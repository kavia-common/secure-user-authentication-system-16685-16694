Build and run

1) Copy environment file
   cp .env.example .env
   Then update NEXT_PUBLIC_API_BASE_URL to point to your backend (e.g., http://localhost:8000).

2) Install dependencies
   npm ci
   or
   npm install

3) Start dev server
   npm run dev

4) Production build
   npm run build
   npm run start   # or `npm run export` for static export

Notes
- The app uses fetch with credentials: 'include'. Ensure your backend sends proper CORS headers with credentials and sets cookies with SameSite=None; Secure for HTTPS.
- If you use `next export`, only fully static pages are emitted. Auth flows depending on runtime APIs still work at runtime when served behind a server that proxies API calls.
