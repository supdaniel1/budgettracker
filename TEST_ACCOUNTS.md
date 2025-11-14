# Test Account Access

This document provides access credentials for testing the Budget Tracker SaaS application.

## ✅ VERIFIED: Test accounts are properly configured and ready to use!

---

## Owner/Admin Account

Use this account to access the admin dashboard and manage the platform.

**✅ VERIFIED Login Credentials:**
- **Email:** `owner@budgettracker.app`
- **Password:** `password123`
- **Status:** Active and ready to use
- **Role:** Owner (bypasses subscription requirements)

**Access Routes:**
- Login: `/login` → Enter credentials above
- Admin Dashboard: `/admin/dashboard`
- User Management: `/admin/users`
- Payment Approvals: `/admin/payments`
- Plan Management: `/admin/plans`
- Settings: `/admin/settings`

**Capabilities:**
- View all users and their subscriptions
- Approve/reject payment submissions
- Manage subscription plans
- View platform analytics (MRR, active users, etc.)
- Suspend/activate user accounts
- Owner accounts bypass subscription requirements

---

## Regular User Accounts

### Pre-Approved Emails for Signup

The following emails are pre-approved for signup with automatic plan assignment:

1. **✅ user@test.com**
   - Plan: Cloud Pro (30 days)
   - Status: Pending (ready for signup)
   - Use this for testing standard user features

2. **✅ demo@test.com**
   - Plan: Cloud Pro (90 days)
   - Status: Pending (ready for signup)
   - Use this for extended demo/testing

**How to Create Account:**
1. Go to `/signup`
2. Use one of the pre-approved emails above (user@test.com or demo@test.com)
3. Fill in the signup form:
   - **Email:** user@test.com or demo@test.com
   - **Full Name:** Any name you want (e.g., "Test User")
   - **Username:** Any unique username (e.g., "testuser")
   - **Contact Number:** Any phone number (e.g., "+63 912 345 6789")
   - **Password:** Choose any password (e.g., "password123") - Remember it for login!
4. Click "Sign Up"
5. Account will be automatically approved with Cloud Pro plan
6. Complete the 5-step onboarding flow
7. Start using all features!

---

## Testing Workflow

### As Owner/Admin:

1. **Login:**
   - Go to `/login`
   - Email: owner@budgettracker.app
   - Password: password123

2. **Navigate Admin Panel:**
   - Dashboard: `/admin/dashboard` - See platform overview
   - Users: `/admin/users` - Manage user accounts
   - Payments: `/admin/payments` - Review pending payments
   - Plans: `/admin/plans` - Manage subscription plans
   - Settings: `/admin/settings` - Configure platform settings

### As Regular User:

1. **Sign Up:**
   - Use `user@test.com` or `demo@test.com`
   - Fill in required fields
   - Set a password you'll remember

2. **Complete Onboarding (5 steps):**
   - Step 1: Select your financial goal
   - Step 2: Create your first wallet
   - Step 3: Estimate monthly spending
   - Step 4: Choose mode (Simple/Pro)
   - Step 5: Add your first transaction

3. **Explore Features:**
   - Dashboard: Financial health score, safe-to-spend, runway
   - Wallets: Create and manage multiple wallets
   - Transactions: Add/edit with QuickAdd button
   - Bills: Track recurring bills with reminders
   - Calendar: View transactions by date
   - Analytics: Charts and spending insights
   - Loans: Manage debts with progress tracking
   - Goals: Set and track savings goals
   - Income: Add income sources with FX conversion
   - Notifications: Bell icon in dashboard
   - Profile: Export data, manage settings

---

## Feature Testing Checklist

### Core Features:
- [ ] Dashboard shows accurate financial health score
- [ ] Wallet creation and transaction logging
- [ ] Bills tracking with due date reminders
- [ ] Loans management with progress tracking
- [ ] Goals tracking with visual progress
- [ ] Income sources with currency conversion
- [ ] Notifications center with unread badges
- [ ] Calendar view with daily transaction totals
- [ ] Analytics with Recharts visualizations
- [ ] Profile data export (JSON)

### Admin Features:
- [ ] View dashboard metrics (users, MRR, pending payments)
- [ ] Approve/reject user payment submissions
- [ ] Create/edit subscription plans
- [ ] Suspend/activate user accounts
- [ ] View user subscription details

### Cloud vs Local Storage:
- Users with Cloud Pro plan: Data syncs to Supabase
- Users without active subscription: Data stored locally only
- Owner accounts don't require subscriptions

---

## Important Notes

1. **Owner Password:** `password123` (pre-configured)
2. **User Passwords:** Set during signup (you choose)
3. **Data Isolation:** Each account has separate data
4. **Onboarding:** Required for new user accounts (skipped for owner)
5. **Cloud Sync:** Enabled for Cloud Pro plan users
6. **Admin Access:** Only owner role can access `/admin/*` routes
7. **Subscription Bypass:** Owner accounts login without subscription checks

---

## Troubleshooting

### "Invalid email or password" error:
- **For owner account:** Ensure you're using `owner@budgettracker.app` and `password123`
- **For user accounts:** Make sure you've signed up first before trying to login

### "Not confirmed, contact owner" error:
- This should NOT happen anymore after the fix
- If it does, verify your email is exactly `user@test.com` or `demo@test.com`
- Contact support if issue persists

### Clear local storage:
If switching between accounts, clear browser local storage:
```javascript
// Open browser console and run:
localStorage.clear();
```

---

## Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run type checking
npm run typecheck

# Seed test accounts (if needed)
npm run seed
```

---

## Database Verification

To verify test accounts in database:

```sql
-- Check owner account
SELECT email, role, is_active FROM users WHERE email = 'owner@budgettracker.app';

-- Check invited emails
SELECT email, status FROM invited_emails WHERE email IN ('user@test.com', 'demo@test.com');

-- Check plans
SELECT name, cloud_sync_enabled FROM plans;
```

---

## Support & Issues

If you encounter any issues during testing:
1. Check browser console for errors
2. Verify database migrations are applied
3. Ensure environment variables are set correctly (.env file)
4. Clear local storage if switching between accounts
5. Try the troubleshooting steps above
