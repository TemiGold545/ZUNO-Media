# ZUNO

**Your World. One Platform.** A cross-platform social network starter for web, Android and iOS.

## Stage 1 included
- Responsive Expo Router application (web + mobile)
- Supabase email/password registration and login
- Profile creation and profile editing basics
- Authenticated home feed
- Create text posts
- Like posts
- SQL schema with Row Level Security policies

## Requirements
- Node.js 20 LTS
- npm
- A GitHub account
- A Supabase project (free tier is enough to start)

## 1. Configure Supabase
1. Create a project at https://supabase.com.
2. Open **Project Settings → API**.
3. Copy the Project URL and `anon` / publishable key.
4. In the Supabase SQL Editor, run `supabase/schema.sql`.
5. In **Authentication → URL Configuration**, add your local and deployed app URLs to the allowed redirect URLs.

## 2. Configure environment
Copy `.env.example` to `.env` and fill in your Supabase values:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

These are the Supabase project URL and public anon/publishable key. Never put a Supabase `service_role` key or any private API secret in this app.

## 3. Install and run
```bash
npm install
npx expo start
```
- Press `w` for web.
- Scan the QR code with Expo Go for Android/iOS.
- Or run `npm run android` / `npm run ios` where the relevant development environment is installed.

## 4. Publish to a new GitHub repository
1. On GitHub, create a new **empty** repository named `ZUNO` (do not add a README, licence or .gitignore because this folder already has them).
2. Extract this ZIP.
3. Open a terminal inside the extracted `ZUNO` folder and run:

```bash
git init
git add .
git commit -m "Build ZUNO Stage 1 foundation"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/ZUNO.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

## 5. Deploy the website
Expo web can be built with:
```bash
npx expo export --platform web
```
The output is in `dist/`. Deploy `dist/` to a static hosting provider. Configure the same two `EXPO_PUBLIC_...` variables in the hosting dashboard before building.

## Important notes
- This is a Stage 1 starter, not a finished global social platform.
- Email confirmation may be enabled in Supabase. If enabled, users must confirm their email before signing in.
- Add your real privacy policy, terms, moderation workflow and reporting process before opening registration publicly.
- Image uploads, video, realtime messaging, calls, live streaming and AI integrations are planned for later stages.
