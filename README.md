# NBAkiranandan Portfolio

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features dark/light mode, blog with MDX support, project showcase, and contact form.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Blog**: Gray-matter + Remark (Markdown/MDX)
- **Deployment**: Vercel (recommended)

## ✨ Features

- 🌓 Dark/Light mode with system preference detection
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- 📝 Blog with Markdown/MDX support
- 🖼️ Project showcase with tech stacks
- 📊 Skills visualization with progress bars
- 📧 Contact form (ready for Formspree/EmailJS)
- ♿ Accessible (ARIA labels, semantic HTML)
- 🔍 SEO optimized (meta tags, sitemap, robots.txt)
- 📄 Resume download support
- 📱 PWA ready (manifest.json)

## 📦 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/NBAkiranandan/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Build the application
npm run build

# Preview production build locally
npm run start
```

## 📁 Project Structure

```
portfolio/
├── public/                 # Static assets
│   ├── manifest.json      # PWA manifest
│   ├── robots.txt         # SEO robots
│   └── resume.pdf         # Your resume (replace this)
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── blog/          # Blog pages
│   │   │   ├── [slug]/    # Individual blog post
│   │   │   └── page.tsx   # Blog listing
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Home page
│   │   └── sitemap.ts     # Auto-generated sitemap
│   ├── components/        # React components
│   │   ├── header.tsx     # Navigation header
│   │   ├── hero.tsx       # Hero section
│   │   ├── about.tsx      # About section
│   │   ├── skills.tsx     # Skills section
│   │   ├── projects.tsx   # Projects showcase
│   │   ├── blog.tsx       # Blog preview
│   │   ├── contact.tsx    # Contact form
│   │   ├── footer.tsx     # Footer
│   │   └── providers.tsx  # Context providers
│   └── lib/               # Utility functions
│       └── blog.ts        # Blog data fetching
├── content/
│   └── blog/              # Markdown blog posts
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

## ✍️ Adding Blog Posts

Create `.md` or `.mdx` files in `content/blog/`:

```markdown
---
title: 'Your Post Title'
date: '2024-12-01'
excerpt: 'A brief description for previews and SEO'
tags: ['Tag1', 'Tag2', 'Tag3']
readTime: '5 min read'
coverImage: '/path/to/image.png'  # optional
---

Your content here with **Markdown** support.
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom primary colors
      },
    },
  },
}
```

### Content

Update the following components with your information:
- `src/components/hero.tsx` - Hero section content
- `src/components/about.tsx` - About me details
- `src/components/skills.tsx` - Skills and proficiency levels
- `src/components/projects.tsx` - Project showcase
- `src/components/contact.tsx` - Contact information

### Resume

Replace `public/resume.pdf` with your actual resume PDF.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js settings
4. Add environment variables if needed
5. Deploy!

### Other Platforms

The project is configured for static export (`output: 'export'` in `next.config.js`), so it can be deployed to:
- Netlify
- GitHub Pages
- Cloudflare Pages
- Firebase Hosting
- Any static hosting service

## 📄 License

MIT License - feel free to use this as a template for your own portfolio!

## 🤝 Contributing

Feel free to fork this project and customize it for your own use. If you find bugs or have suggestions, please open an issue.

---

Built with ❤️ by [NBAkiranandan](https://github.com/NBAkiranandan)