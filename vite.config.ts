import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

/**
 * Custom Vite plugin to serve files from the Captures/ directory
 * at the /Captures/ URL path during development.
 * For production builds, copy Captures/ into dist/ separately or
 * use a CDN / server static folder.
 */
function serveCapturesPlugin() {
  const capturesDir = path.resolve(__dirname, 'Captures')

  return {
    name: 'serve-captures',
    configureServer(server: any) {
      server.middlewares.use('/Captures', (req: any, res: any, next: any) => {
        // Decode the URL path and strip leading slash
        const filePath = path.join(capturesDir, decodeURIComponent(req.url || ''))

        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          // Determine content type
          const ext = path.extname(filePath).toLowerCase()
          const mimeTypes: Record<string, string> = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.webp': 'image/webp',
            '.mp4': 'video/mp4',
            '.mov': 'video/quicktime',
            '.webm': 'video/webm',
          }
          const mimeType = mimeTypes[ext] || 'application/octet-stream'
          res.setHeader('Content-Type', mimeType)
          res.setHeader('Cache-Control', 'public, max-age=86400')

          // Stream file
          const stream = fs.createReadStream(filePath)
          stream.pipe(res)
          stream.on('error', () => next())
        } else {
          next()
        }
      })
    },
    closeBundle() {
      const srcDir = path.resolve(__dirname, 'Captures')
      const destDir = path.resolve(__dirname, 'dist/Captures')
      if (fs.existsSync(srcDir)) {
        console.log('📦 Copying Captures/ directory to dist/Captures/ for production...')
        try {
          if (typeof fs.cpSync === 'function') {
            fs.cpSync(srcDir, destDir, { recursive: true })
          } else {
            const copyDir = (src: string, dest: string) => {
              if (fs.statSync(src).isDirectory()) {
                if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true })
                fs.readdirSync(src).forEach(child => {
                  copyDir(path.join(src, child), path.join(dest, child))
                })
              } else {
                fs.copyFileSync(src, dest)
              }
            }
            copyDir(srcDir, destDir)
          }
          console.log('✅ Successfully copied Captures/ directory to build output!')
        } catch (err) {
          console.error('❌ Failed to copy Captures directory:', err)
        }
      }
    }
  }
}

export default defineConfig({
  plugins: [
    react(),
    serveCapturesPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          router: ['react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 3000,
    fs: {
      allow: ['..'],
    },
  },
})
