// ── Media Types ───────────────────────────────────────────────────────────────

export interface MediaImage {
  type: 'image';
  filename: string;
  path: string;
}

export interface MediaVideo {
  type: 'video';
  filename: string;
  path: string;
}

export interface MediaManifest {
  generatedAt: string;
  totalImages: number;
  totalVideos: number;
  images: MediaImage[];
  videos: MediaVideo[];
}

// ── Navigation Types ──────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

// ── Gallery Types ─────────────────────────────────────────────────────────────

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  filename: string;
}

// ── Contact Form Types ────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}
