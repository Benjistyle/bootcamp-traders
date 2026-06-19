# Bootcamp Traders Journal

Professional trading journal PWA for FTMO and prop firm traders.

---

## 🚀 Deploy in 15 Minutes

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Run locally to test
```bash
npm run dev
# Open http://localhost:3000
```

### Step 3 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Bootcamp Traders Journal"
git remote add origin https://github.com/YOUR_USERNAME/bootcamp-traders.git
git push -u origin main
```

### Step 4 — Deploy to Vercel (free)
1. Go to https://vercel.com and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `bootcamp-traders` repository
4. Click **Deploy** — done in ~60 seconds
5. Your app is live at `https://bootcamp-traders.vercel.app`

### Step 5 — Custom domain (optional)
In Vercel → Settings → Domains → add `journal.bootcamptraders.com`

---

## 📱 Install as App on Phone

### iPhone / iPad
1. Open your Vercel URL in **Safari**
2. Tap the **Share** button (box with arrow)
3. Tap **"Add to Home Screen"**
4. Tap **Add** — it installs like a real app

### Android
1. Open your Vercel URL in **Chrome**
2. Tap the **three dots** menu
3. Tap **"Add to Home Screen"** or **"Install App"**
4. Tap **Install**

---

## 🔑 Add API Key for AI Coach

The AI Coach uses the Anthropic Claude API.

1. Get a key at https://console.anthropic.com
2. In Vercel → your project → Settings → Environment Variables
3. Add: `ANTHROPIC_API_KEY` = `sk-ant-...your-key...`

Then update `src/components/App.tsx` — replace the direct API call
with a call to `/api/coach` (see below):

```
src/app/api/coach/route.ts   ← server-side API route (keeps key secret)
```

---

## 🎨 Replace Icons with Your Logo

1. Go to https://realfavicongenerator.net
2. Upload your logo
3. Download the package
4. Replace files in `public/icons/`

---

## 📁 Project Structure

```
bootcamp-traders/
├── public/
│   ├── manifest.json          ← PWA config
│   └── icons/                 ← App icons (replace with your logo)
├── src/
│   ├── app/
│   │   ├── layout.tsx         ← HTML shell + PWA meta tags
│   │   ├── page.tsx           ← Entry point
│   │   └── globals.css        ← Global styles
│   ├── components/
│   │   ├── App.tsx            ← Main app + all pages
│   │   ├── Dashboard.tsx      ← Dashboard page
│   │   └── ui.tsx             ← Shared UI primitives
│   └── lib/
│       └── constants.ts       ← Design tokens + data + types
├── next.config.js             ← Next.js + PWA config
├── package.json
└── vercel.json
```

---

## 🔮 Next Steps After Launch

1. **Add real database** — Supabase (free tier) for storing actual trades
2. **Add auth** — NextAuth.js for Google login
3. **Screenshot uploads** — Supabase Storage
4. **Push notifications** — for drawdown warnings
5. **Team features** — Bootcamp leaderboard with real data
