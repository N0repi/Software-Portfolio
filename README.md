# Software Portfolio / Project Hub template

Created by Cavan Smith / Norepi / N0repi

**[Live Demo →](https://norepi.dev)**

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features a clean design with smooth animations, dark/light mode support, and a functional contact form.

## ✨ Features

- 🎨 **Modern UI** - Clean, professional design with custom accent color (#de91ed)
- 📱 **Fully Responsive** - Works beautifully on mobile, tablet, and desktop
- 🌓 **Dark/Light Mode** - Automatic theme switching based on system preferences
- ⚡ **Fast Performance** - Optimized with Next.js 15 and modern best practices
- 🔒 **Secure Contact Form** - Server-side API integration with Web3Forms
- ♿ **Accessible** - ARIA labels, semantic HTML, keyboard navigation
- 🎯 **Multi-Category Projects** - Filter projects by Web3, AI, or Infrastructure
- 📄 **Resume Download** - One-click PDF download
- 🖼️ **Optimized Images** - Next.js Image component for fast loading

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.5 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist Sans & Geist Mono
- **Form Backend**: Web3Forms API
- **Deployment**: Vercel (recommended)

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/N0repi/Software-Portfolio.git
cd project-hub

# Install dependencies
yarn install

# Set up environment variables
# Create .env.local file (see Setup section below)

# Run development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## ⚙️ Setup

### 1. Web3Forms Contact Form

Get your free access key from [Web3Forms](https://web3forms.com):

1. Enter your email: `sonatasquid@proton.me`
2. Get your access key from email
3. Create `.env` in the project root:

```bash
WEB3FORMS_ACCESS_KEY=your_access_key_here
```

**Note**: Use `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (this will expose the key).

### 2. Update Personal Information

Edit these files to customize:

- **Contact**: `src/components/Contact.tsx` - Update email and location
- **Social Links**: `src/components/Hero.tsx` and `Contact.tsx`
- **Resume**: Replace `public/Smith_Cavan_Resume.pdf` with your resume
- **Projects**: `src/components/Projects.tsx` - Add/edit your projects
- **Skills**: `src/components/Skills.tsx` - Update your skills

## 📁 Project Structure

```
project-hub/
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Contact form API (server-side)
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── Header.tsx              # Navigation with mobile menu
│   │   ├── Hero.tsx                # Landing section
│   │   ├── About.tsx               # About me section
│   │   ├── Projects.tsx            # Projects showcase
│   │   ├── Skills.tsx              # Skills overview
│   │   ├── Contact.tsx             # Contact form
│   │   └── Footer.tsx              # Footer
│   └── assets/
│       ├── index.ts                # Icon exports
│       └── *.svg, *.png            # Project icons
├── public/
│   └── Smith_Cavan_Resume.pdf      # Resume download
├── PRODUCTION_CHECKLIST.md         # Pre-deployment checklist
└── WEB3FORMS_SETUP.md             # Contact form setup guide
```

## 🏗️ Build & Deploy

### Build Locally

```bash
# Create production build
yarn build

# Test production build
yarn start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable in Vercel dashboard:
# WEB3FORMS_ACCESS_KEY=your_key_here
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Other Platforms

This is a standard Next.js app and can be deployed to:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Railway
- Your own server with Node.js

## 🎯 Sections

1. **Hero** - Introduction with social links
2. **About** - Professional summary and stats
3. **Projects** - Filterable project showcase with highlights
4. **Skills** - Technology stack and expertise
5. **Contact** - Working contact form and information
6. **Footer** - Copyright and navigation

## 📝 Available Scripts

```bash
yarn dev          # Start development server
yarn build        # Create production build
yarn start        # Start production server
yarn lint         # Run ESLint
```

## 🔧 Customization

### Colors

Edit `src/app/globals.css` to change the accent color:

```css
:root {
  --accent: #de91ed; /* Your accent color */
  --accent-hover: #c871d8; /* Hover state */
}
```

### Adding Projects

Edit `src/components/Projects.tsx`:

```typescript
{
  id: X,
  title: "Project Name",
  role: "Your Role",
  description: "Project description...",
  tech: ["Tech1", "Tech2"],
  category: ["web3", "AI"],  // Can have multiple categories
  image: images.yourIcon,    // Or emoji string
  link: "https://project-url.com",
  highlights: [
    "Key achievement 1",
    "Key achievement 2",
  ],
}
```

## ✅ Production Checklist

Before deploying, review [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) for:

- Environment variables setup
- Testing checklist
- SEO optimization
- Performance checks
- Security review

## 📄 License

This project is open source and available for personal use.

## 👤 Contact

- **Email**: sonatasquid@proton.me
- **GitHub**: [@N0repi](https://github.com/N0repi)
- **LinkedIn**: [Cavan Smith](https://www.linkedin.com/in/cavan-smith-aa17611b7/)
- **Portfolio**: [wispi.art](https://www.wispi.art)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Contact form powered by [Web3Forms](https://web3forms.com)
- Fonts: [Geist](https://vercel.com/font) by Vercel

---

**Status**: ✅ Production Ready

Made with ❤️ and Next.js
