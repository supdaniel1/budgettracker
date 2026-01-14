# Budget Tracker Pro - Quick Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Environment Setup

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Database Setup

#### Option A: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project: https://app.supabase.com
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy the entire contents of `supabase/migrations/20240101000000_initial_schema.sql`
5. Paste into the query editor
6. Click **Run** (or press Ctrl/Cmd + Enter)
7. Wait for success message (should create 30+ tables)

#### Option B: Using Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

### Step 4: Verify Database Setup

Run this query in SQL Editor to verify tables were created:

```sql
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public' 
ORDER BY tablename;
```

You should see 30+ tables including:
- users
- plans
- subscriptions
- wallets
- transactions
- categories
- bills
- goals
- achievements
- challenges
- etc.

### Step 5: Start Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Step 6: Test the Application

1. Click **Sign Up**
2. Use a test email: `user@test.com` or `demo@test.com`
3. Fill in the form:
   - Full Name: John Doe
   - Username: johndoe
   - Contact Number: +1234567890
   - Password: Password123 (or any password with uppercase, lowercase, number, 8+ chars)
4. Click **Create Account**
5. You should be redirected to the dashboard!

## 🎯 What's Working

✅ **Authentication**
- Signup with email validation
- Login with session management
- Logout
- Protected routes

✅ **Dashboard**
- Welcome banner with user name
- Mock financial metrics
- Glass card UI
- Dark/Light mode toggle

✅ **Profile**
- User information display
- Subscription details
- Theme toggle
- Settings navigation

✅ **Navigation**
- Bottom navigation bar
- Floating action button
- Route protection
- Active state indicators

✅ **UI/UX**
- Glassmorphism effects
- Smooth animations
- Mobile-first responsive design
- Loading states
- Empty states
- Error boundaries

## 🔧 Troubleshooting

### Issue: "Missing Supabase environment variables"

**Solution**: Create a `.env` file with your Supabase credentials.

### Issue: "No active subscription found"

**Solution**: 
1. Verify the database migration ran successfully
2. Check that `invited_emails` table has your test email
3. Check that `plans` table has the default plans

Run this to verify:
```sql
SELECT * FROM invited_emails;
SELECT * FROM plans;
```

### Issue: "Cannot read properties of null"

**Solution**: 
1. Clear browser localStorage
2. Hard refresh (Ctrl/Cmd + Shift + R)
3. Try logging in again

### Issue: TypeScript errors in IDE

**Solution**: Restart your TypeScript server in VS Code:
- Press Ctrl/Cmd + Shift + P
- Type "Restart TS Server"
- Press Enter

### Issue: Port 5173 already in use

**Solution**: 
```bash
# Kill the process using port 5173
# macOS/Linux:
lsof -ti:5173 | xargs kill -9

# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

## 📱 Mobile Testing

### iOS Safari
1. Get your local IP: `ipconfig getifaddr en0` (Mac) or `ifconfig` (Linux)
2. Run dev server with: `npm run dev -- --host`
3. Open `http://YOUR_IP:5173` on your iPhone

### Android Chrome
1. Same as iOS
2. Or use Android Emulator with `http://10.0.2.2:5173`

### PWA Testing
1. Build: `npm run build`
2. Preview: `npm run preview`
3. Open DevTools > Application > Service Workers
4. Verify service worker is registered

## 🧪 Testing Features

### Test Accounts
- Email: `user@test.com` - 30 day trial
- Email: `demo@test.com` - 90 day trial

### Feature Testing Checklist
- [ ] Sign up with test account
- [ ] Log in with credentials
- [ ] Navigate using bottom nav
- [ ] Toggle dark/light mode
- [ ] View profile and subscription
- [ ] Check help center
- [ ] Test logout
- [ ] Verify session persists on refresh
- [ ] Test mobile responsive design
- [ ] Test glassmorphism effects

## 🎨 Customization

### Change Primary Color

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color-here',
  },
}
```

### Change Theme

Edit `src/services/themeService.ts` to add more themes.

### Add Custom Categories

After login, categories are auto-created. You can add more in the `authService.ts` `createDefaultCategories` method.

## 📊 Database Management

### View All Users
```sql
SELECT id, email, full_name, username, created_at FROM users;
```

### View Active Subscriptions
```sql
SELECT u.email, s.status, p.name as plan_name, s.end_date 
FROM subscriptions s
JOIN users u ON s.user_id = u.id
JOIN plans p ON s.plan_id = p.id
WHERE s.status = 'active';
```

### Reset Test Account
```sql
DELETE FROM subscriptions WHERE user_id IN (
  SELECT id FROM users WHERE email = 'user@test.com'
);
DELETE FROM users WHERE email = 'user@test.com';
```

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Deploy to Netlify

```bash
# Build
npm run build

# Deploy dist/ folder
```

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm i -g firebase-tools

# Initialize
firebase init hosting

# Build
npm run build

# Deploy
firebase deploy
```

## 📚 Next Steps

1. **Read the full README**: `README_FOUNDATION.md`
2. **Explore the code**: Start with `src/App.tsx`
3. **Check the database schema**: `supabase/migrations/20240101000000_initial_schema.sql`
4. **Review documentation**: See all `*.md` files in the root

## 🆘 Need Help?

1. Check `IMPLEMENTATION_SUMMARY.md` for feature details
2. Check `FILE_STRUCTURE.md` for project organization
3. Review component code for inline comments
4. Check browser console for errors
5. Check Supabase logs in dashboard

## ✅ Verification Checklist

Before considering setup complete, verify:

- [ ] `npm install` completed without errors
- [ ] `.env` file created with Supabase credentials
- [ ] Database migration ran successfully (30+ tables created)
- [ ] `npm run dev` starts without errors
- [ ] Can access http://localhost:5173
- [ ] Can sign up with test email
- [ ] Can log in with created account
- [ ] Dashboard loads with user data
- [ ] Can navigate between pages
- [ ] Dark mode toggle works
- [ ] `npm run build` completes successfully
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes (0 errors acceptable)

---

**Setup Time**: ~5 minutes  
**Difficulty**: Easy  
**Prerequisites**: Node.js 18+, Supabase account

Happy coding! 🎉
