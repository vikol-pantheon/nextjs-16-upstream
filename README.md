# Next.js 16 Upstream Template

Minimal Next.js 16 upstream template with Pantheon cache handler configuration. Designed for creating new projects or migrating from Next.js 15 to 16.

## Features

- Next.js 16.1.6 with Turbopack (default bundler)
- React 19.2.0
- TypeScript 5
- Pantheon cache handler with auto-detection (GCS/file-based)
- Minimal and unopinionated (no styling framework)
- App Router architecture

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

### Production

```bash
npm start
```

This will build and start the production server.

### Build Only

```bash
npm run build
```

## Cache Handler

This template includes `@pantheon-systems/nextjs-cache-handler` pre-configured with auto-detection:

- **Production (Pantheon):** Uses Google Cloud Storage when `CACHE_BUCKET` environment variable is set
- **Development (Local):** Uses file-based caching

### Configuration

The cache handler is configured in `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  cacheHandler: path.resolve('./cacheHandler.ts'),
  cacheMaxMemorySize: 0, // Disable in-memory caching
};
```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `CACHE_BUCKET` | GCS bucket name for cache storage | Required for production |
| `OUTBOUND_PROXY_ENDPOINT` | Edge cache proxy endpoint | Optional |
| `CACHE_DEBUG` | Enable debug logging (`true` or `1`) | Optional |

### Example .env

```bash
# Production (Pantheon)
CACHE_BUCKET=your-gcs-bucket-name

# Optional
CACHE_DEBUG=true
OUTBOUND_PROXY_ENDPOINT=https://your-edge-cache-endpoint
```

## Migrating from Next.js 15

This template supports migration from Next.js 15 to 16:

### Turbopack (Default in v16)

- **No webpack config:** Works out of the box with Turbopack
- **Has webpack config:** Remove it or use `npm run build -- --webpack` to keep using Webpack
- **Already using Turbopack in v15:** Seamless migration, no changes needed

### Key Changes in Next.js 16

- Turbopack is now stable and default (was experimental in v15)
- New cache system with explicit `use cache` directive
- `cacheComponents` flag for new caching features
- Improved performance and build times

## Project Structure

```
nextjs-v16-upstream/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── public/                  # Static assets (empty by default)
├── cacheHandler.ts          # Pantheon cache handler configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript configuration
```

## Adding Styling

This template is unopinionated about styling. Add your preferred solution:

### Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### CSS Modules

Create `app/page.module.css` and import in your components.

### Styled Components

```bash
npm install styled-components
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Build and start production server
- `npm run lint` - Run ESLint

## Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js 16 Release Notes](https://nextjs.org/blog/next-16)
- [Pantheon Cache Handler](https://github.com/pantheon-systems/nextjs-cache-handler)
- [Turbopack Documentation](https://nextjs.org/docs/app/api-reference/turbopack)

## Support

For issues related to:
- **Next.js:** [Next.js GitHub](https://github.com/vercel/next.js)
- **Pantheon Cache Handler:** [pantheon-systems/nextjs-cache-handler](https://github.com/pantheon-systems/nextjs-cache-handler)
- **Pantheon Platform:** [Pantheon Documentation](https://docs.pantheon.io)

## License

MIT
