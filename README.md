# QuickNotes - Study App

## Setup Real Services

1. **Supabase** (Auth/DB):
   - Go to app.supabase.com → New Project
   - Wait ~2min, Settings > API → Copy URL & anon/public key
   - Create table `profiles` (SQL):
     ```
     CREATE TABLE profiles (
       id uuid REFERENCES auth.users NOT NULL PRIMARY KEY,
       name text,
       subscription text DEFAULT 'standard',
       aiQuestionsUsedToday int DEFAULT 0,
       papersAccessedToday int DEFAULT 0
     );
     ```

2. **Blackbox AI**:
   - x.ai/blackbox → Sign up → API Keys → Create (free tier)

3. **Keys**:
   ```
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   VITE_BLACKBOX_API_KEY=bbx_...
   ```

4. **Run**:
   ```
   npm install
   npm run dev
   ```

**Features**: Real AI chat, Supabase auth, usage limits.

Test /ai for real responses!

