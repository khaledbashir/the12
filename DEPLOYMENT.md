# Deployment Guide - EverythingLLM Landing Page

This guide covers various deployment options for the EverythingLLM landing page.

## Quick Deploy Options

### 1. Vercel (Recommended)

The easiest way to deploy your Next.js app.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the Vercel Dashboard:
1. Import your Git repository
2. Vercel will auto-detect Next.js
3. Click "Deploy"

### 2. Netlify

```bash
# Build the project
npm run build

# Deploy using Netlify CLI
npm i -g netlify-cli
netlify deploy --prod
```

Or use Netlify Dashboard:
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### 3. Docker

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine AS base

# Dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Runner
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t everythingllm-landing .
docker run -p 3000:3000 everythingllm-landing
```

### 4. Static Export

For static hosting (GitHub Pages, S3, etc.):

Update `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
};

export default nextConfig;
```

Build:
```bash
npm run build
```

The static files will be in the `out` directory.

## Environment Variables

If you add any environment variables in the future:

1. Create `.env.local`:
```bash
NEXT_PUBLIC_API_URL=https://api.everythingllm.com
```

2. Add to your deployment platform:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables
- **Docker**: Use `-e` flag or `.env` file

## Performance Optimization

### Enable Image Optimization

If using images, configure in `next.config.ts`:
```typescript
const nextConfig = {
  images: {
    domains: ['your-cdn-domain.com'],
  },
};
```

### Enable Compression

Most platforms (Vercel, Netlify) handle this automatically.

For custom servers, use:
```bash
npm install compression
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm run lint
```

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

## SSL/HTTPS

- **Vercel & Netlify**: Automatic SSL certificates
- **Custom Server**: Use Let's Encrypt with Certbot

## Monitoring

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Use different port
PORT=3001 npm run dev
```

## Production Checklist

- [ ] Build passes without errors
- [ ] All links work correctly
- [ ] Mobile responsive tested
- [ ] Performance optimized (Lighthouse score > 90)
- [ ] SEO meta tags configured
- [ ] Analytics configured
- [ ] Error tracking configured
- [ ] SSL certificate active
- [ ] Custom domain configured
- [ ] Environment variables set

## Support

For deployment issues:
- Next.js Docs: https://nextjs.org/docs/deployment
- Vercel Support: https://vercel.com/support
- Netlify Docs: https://docs.netlify.com
