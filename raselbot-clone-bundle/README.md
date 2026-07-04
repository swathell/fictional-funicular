# RaselBot Clone

Arabic RTL landing page clone prepared for GitHub, Vercel, and a future Supabase connection.

## Local setup

```bash
npm run dev
```

Open `http://localhost:4173`.

No package install is required for the current static clone. The build script uses Node's built-in modules only.

## Supabase setup

1. Copy `.env.example` to `.env.local`.
2. Add your Supabase project URL and public anon key.
3. The client is prepared in `src/supabaseClient.js`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel project settings.
4. Deploy.
