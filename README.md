# PlasmaWeb - Igniting Your Digital Presence

A modern, futuristic website built with Next.js, featuring a dark theme with neon glow effects and smooth animations.

## 🚀 Features

- **Modern Design**: Dark theme with neon cyan, magenta, and purple accents
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **SEO Ready**: Built with Next.js App Router for optimal SEO
- **Performance Optimized**: Fast loading times and smooth transitions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Poppins & Orbitron (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd plasmaweb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and configure the build
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to link your project

## 📝 Configuration

### Formspree Setup (Contact Form)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and copy the form ID
3. Update `components/ContactForm.tsx` line 25:
   ```tsx
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```
   Replace `YOUR_FORM_ID` with your actual Formspree form ID

### Customization

- **Colors**: Edit `tailwind.config.js` to customize neon colors
- **Content**: Update text content in page components
- **Fonts**: Modify font imports in `app/layout.tsx`

## 📁 Project Structure

```
plasmaweb/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── services/          # Services page
│   ├── pricing/           # Pricing page
│   ├── contact/           # Contact page
│   └── globals.css        # Global styles
├── components/             # Reusable React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer component
│   ├── Button.tsx         # Glowing button component
│   ├── ServiceCard.tsx    # Service card with animations
│   ├── PriceCard.tsx      # Pricing card component
│   └── ContactForm.tsx    # Contact form with Formspree
├── public/                # Static assets
└── package.json          # Dependencies
```

## 🎨 Design System

- **Primary Colors**: Neon Cyan (#00ffff), Neon Magenta (#ff00ff), Electric Purple (#9d4edd)
- **Background**: Dark (#0a0a0a) with secondary (#0f0f1a)
- **Typography**: Poppins (body) & Orbitron (headings)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For questions or support, please contact us through the contact form on the website.

---

Built with ❤️ by PlasmaWeb

