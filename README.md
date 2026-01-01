# EverythingLLM Landing Page

A professional, dark noir-themed landing page for EverythingLLM - the complete AI-powered platform featuring all 20 comprehensive feature categories.

## 🎨 Design Features

- **Dark Noir Aesthetic**: Sophisticated dark theme with zinc-950/900 backgrounds
- **Purple & Blue Accents**: Gradient overlays and hover effects
- **High Contrast**: Optimized for readability
- **Smooth Animations**: Transitions and hover effects throughout
- **Responsive Design**: Mobile-first approach with full responsiveness

## 📦 Tech Stack

- **Next.js 16**: Using App Router for modern React development
- **Tailwind CSS v4**: For utility-first styling
- **TypeScript**: For type safety
- **Lucide React**: For beautiful icons
- **React 19**: Latest React features

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## 📋 All 20 Feature Categories

1. **Document Editor Features** - BlockSuite, Custom Blocks, AI-Powered, Templates, Multi-Scope Generator
2. **AI Chat & RAG Features** - Chat System, Document Context, Smart Actions, Rate Card
3. **PDF & Document Export** - PDF Generation, Templates, Formats, Asset Handling
4. **CRM System** - Pipeline Management, Deal Cards, Automation
5. **Automation & Workflows** - Agent Builder, n8n, Webhooks
6. **AI Model Integration** - 25+ LLM Providers, 10+ Vector Databases, 311+ MCP Servers, Integration Vault
7. **Multi-Tenant & User Management** - Organization, Roles, Features, Invitations, Plans
8. **Workspace Features** - Types, Settings, AI Config, Proposal Mode, Branding
9. **Public Proposal System** - Features, Signature Data
10. **Embed Widget** - Features, Pipeline Integration
11. **Slash Commands System** - Built-in, Custom
12. **System Prompt Variables** - Dynamic variables for flexible prompt engineering
13. **Code Artifacts** - Interactive code generation and management
14. **Prompt History** - Complete history and versioning
15. **Community Hub** - Share, Item Types
16. **Browser Extension** - Chrome and Firefox support
17. **API Access** - REST API, Key Management
18. **Security & Compliance** - Auth, Authorization, Data Protection, GDPR, Audit, Rate Limiting
19. **Deployment Options** - Platforms, Infrastructure
20. **Feature Toggles** - Runtime feature management

## 🎯 Key Sections

- **Hero Section**: Compelling value proposition with key stats
- **Features Section**: Interactive filtering (All, AI & ML, Enterprise, Developer Tools)
- **Highlights Section**: Key benefits and performance metrics
- **Pricing Section**: Three tiers (Starter, Professional, Enterprise)
- **CTA Section**: Call-to-action with trial information
- **Footer**: Comprehensive links and social media

## 🧩 Component Structure

```
app/
├── page.tsx          # Main landing page
├── layout.tsx        # Root layout with metadata
└── globals.css       # Global styles and theme

components/
├── Hero.tsx          # Hero section
├── Features.tsx      # Feature categories with filtering
├── FeatureCard.tsx   # Expandable feature card component
├── Highlights.tsx    # Key benefits and metrics
├── Pricing.tsx       # Pricing tiers
├── CTA.tsx          # Call-to-action section
└── Footer.tsx       # Footer with links
```

## 🎨 Color Palette

- **Background**: `zinc-950`, `zinc-900`
- **Surface**: `zinc-800/50` with backdrop blur
- **Accent**: `purple-400`, `purple-500`, `blue-400`, `blue-500`
- **Text**: `white`, `zinc-300`, `zinc-400`
- **Borders**: `zinc-800/50`, `zinc-700/50`

## ✨ Interactive Features

- **Feature Filtering**: Filter features by category (All, AI & ML, Enterprise, Developer Tools)
- **Expandable Cards**: Click to reveal detailed feature lists
- **Smooth Scrolling**: Anchor links with smooth scroll behavior
- **Hover Effects**: Interactive hover states throughout

## 📱 Responsive Breakpoints

- **Mobile**: Default (< 640px)
- **Tablet**: sm: 640px, md: 768px
- **Desktop**: lg: 1024px, xl: 1280px

## 🔧 Customization

All components are modular and can be easily customized:
- Edit feature categories in `components/Features.tsx`
- Update colors in `app/globals.css`
- Modify pricing tiers in `components/Pricing.tsx`
- Customize hero content in `components/Hero.tsx`

## 📄 License

This project is built for demonstration purposes.
