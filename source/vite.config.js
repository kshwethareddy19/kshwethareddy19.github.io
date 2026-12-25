import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The picture that LinkedIn and WhatsApp show needs the full address of the site.
// GitHub gives the address to the build as SITE_URL (see .github/workflows/deploy.yml).
const linkPreview = {
  name: 'link-preview',
  transformIndexHtml() {
    const site = process.env.SITE_URL?.replace(/\/$/, '')
    if (!site) return []
    return [
      { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` } },
      { tag: 'meta', attrs: { property: 'og:url', content: `${site}/` } },
      { tag: 'meta', attrs: { property: 'og:image', content: `${site}/preview.png` } },
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    ]
  },
}

// base './' lets the same build work at name.github.io and at name.github.io/portfolio
export default defineConfig({ base: './', plugins: [react(), linkPreview] })
