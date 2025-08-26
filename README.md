# segv0-site (Next.js + Contentlayer + Tailwind + Upstash)

- Next 14 (Node 20 ile)
- App Router
- Contentlayer MDX (Blog + Writeups)
- rehype-pretty-code + shiki
- View counter (Upstash, opsiyonel)
- RSS: `/feed.xml`

## Kurulum
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vercel
- Node.js: 20 (Project Settings)
- Install Command: `npm install --legacy-peer-deps`
- Build Command: `npm run build`
- Env: `SITE_URL`, `SITE_NAME`, opsiyonel `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

## İçerik
- Blog: `content/blog/*.mdx`
- Writeups: `content/writeups/*.mdx`
