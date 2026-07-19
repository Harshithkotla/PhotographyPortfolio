/**
 * generateMediaManifest.js
 *
 * Scans the ./Captures folder recursively, detects images and videos,
 * and generates a media.json file for consumption by the React app.
 *
 * Usage: node generateMediaManifest.js
 * NPM:   npm run generate-media
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ── Configuration ────────────────────────────────────────────────────────────

const CAPTURES_DIR  = path.join(__dirname, 'Captures');
const PUBLIC_DIR    = path.join(__dirname, 'public');
const OUTPUT_FILE   = path.join(PUBLIC_DIR, 'media.json');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.webm']);

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Recursively walks a directory and returns all file paths.
 * @param {string} dir - Absolute path to directory
 * @returns {string[]} - Array of absolute file paths
 */
function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files   = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDir(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Converts an absolute file path to a relative URL path
 * from the project root, using forward slashes.
 * @param {string} absPath - Absolute path to file
 * @returns {string} - Relative URL path (e.g. "Captures/image.jpg")
 */
function toRelativePath(absPath) {
  return path.relative(__dirname, absPath).replace(/\\/g, '/');
}

/**
 * Extracts width and height from PNG, JPEG, and WebP image files.
 * Falls back to 2000x1500 if the format is unsupported or parsing fails.
 */
function getImageSize(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    if (buffer.length < 30) return { width: 2000, height: 1500 };

    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) {
      if (buffer.length >= 24) {
        const width = buffer.readUInt32BE(16);
        const height = buffer.readUInt32BE(20);
        return { width, height };
      }
    }
    
    // JPEG: FF D8
    if (buffer[0] === 0xFF && buffer[1] === 0xD8) {
      let offset = 2;
      while (offset < buffer.length) {
        if (offset + 2 > buffer.length) break;
        const marker = buffer.readUInt16BE(offset);
        offset += 2;
        
        // SOF markers
        if (
          (marker >= 0xFFC0 && marker <= 0xFFC3) ||
          (marker >= 0xFFC5 && marker <= 0xFFC7) ||
          (marker >= 0xFFC9 && marker <= 0xFFCB) ||
          (marker >= 0xFFCD && marker <= 0xFFCF)
        ) {
          if (offset + 7 > buffer.length) break;
          const height = buffer.readUInt16BE(offset + 3);
          const width = buffer.readUInt16BE(offset + 5);
          return { width, height };
        }
        
        if (marker === 0xFFD9 || marker === 0xFFDA) {
          break;
        }
        
        if (offset + 2 > buffer.length) break;
        const length = buffer.readUInt16BE(offset);
        offset += length;
      }
    }

    // WebP: RIFF ... WEBP
    if (
      buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46 &&
      buffer[8] === 0x57 && buffer[9] === 0x45 && buffer[10] === 0x42 && buffer[11] === 0x50
    ) {
      const chunkHeader = buffer.toString('ascii', 12, 16);
      if (chunkHeader === 'VP8X' && buffer.length >= 30) {
        const width = (buffer.readUIntLE(24, 3) & 0xFFFFFF) + 1;
        const height = (buffer.readUIntLE(27, 3) & 0xFFFFFF) + 1;
        return { width, height };
      }
      if (chunkHeader === 'VP8L' && buffer.length >= 25) {
        const val = buffer.readUInt32LE(21);
        const width = (val & 0x3FFF) + 1;
        const height = ((val >> 14) & 0x3FFF) + 1;
        return { width, height };
      }
      if (chunkHeader === 'VP8 ' && buffer.length >= 30) {
        const width = buffer.readUInt16LE(26);
        const height = buffer.readUInt16LE(28);
        return { width, height };
      }
    }
  } catch (e) {
    console.warn(`⚠️ Warning: could not parse dimensions for ${filePath}:`, e.message);
  }
  
  return { width: 2000, height: 1500 };
}

// ── Main ─────────────────────────────────────────────────────────────────────

function generateManifest() {
  if (!fs.existsSync(CAPTURES_DIR)) {
    console.error(`❌  Captures directory not found at: ${CAPTURES_DIR}`);
    process.exit(1);
  }

  const allFiles = walkDir(CAPTURES_DIR);

  const images = [];
  const videos = [];

  for (const filePath of allFiles) {
    const ext      = path.extname(filePath).toLowerCase();
    const filename = path.basename(filePath);
    const rel      = toRelativePath(filePath);

    if (IMAGE_EXTENSIONS.has(ext)) {
      const size = getImageSize(filePath);
      images.push({
        type: 'image',
        filename,
        path: rel,
        width: size.width,
        height: size.height,
      });
    } else if (VIDEO_EXTENSIONS.has(ext)) {
      videos.push({
        type: 'video',
        filename,
        path: rel,
      });
    }
    // Unsupported file types are silently ignored
  }

  // Sort alphabetically by filename for consistent ordering
  images.sort((a, b) => a.filename.localeCompare(b.filename));
  videos.sort((a, b) => a.filename.localeCompare(b.filename));

  const manifest = {
    generatedAt: new Date().toISOString(),
    totalImages: images.length,
    totalVideos: videos.length,
    images,
    videos,
  };

  // Ensure public/ directory exists
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2), 'utf-8');

  console.log('✅  media.json generated successfully!');
  console.log(`   📷  Images : ${images.length}`);
  console.log(`   🎬  Videos : ${videos.length}`);
  console.log(`   📁  Output : ${OUTPUT_FILE}`);
}

generateManifest();
