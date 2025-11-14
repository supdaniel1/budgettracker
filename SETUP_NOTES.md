# Setup Notes

## Important: Authentication Setup Required

The application currently uses a **custom authentication system** with bcrypt password hashing that runs in the browser. This is implemented for demonstration purposes.

### Current Authentication Flow

1. **Signup**:
   - User submits email (must be in `invited_emails` table)
   - Password is hashed with bcrypt in browser
   - User record created in `users` table
   - Subscription created based on invite

2. **Login**:
   - User submits email and password
   - Password verified against hash in `users` table
   - User data stored in localStorage
   - Subscription validated

### RLS Configuration Note

The current RLS policies use `current_setting('app.current_user_id')` for user context. However, since we're using a custom auth system, **you need to set this context variable on each authenticated request**.

#### Quick Fix for RLS

Add this to your AppContext after login:

```typescript
await supabase.rpc('set_config', {
  key: 'app.current_user_id',
  value: userId
}).maybeSingle();
```

This is already implemented in the `loadSubscription` function in `src/context/AppContext.tsx`.

### Alternative: Use Supabase Auth

For production, you should migrate to Supabase Auth:

1. Remove custom auth from `authService.ts`
2. Use `supabase.auth.signUp()` and `supabase.auth.signInWithPassword()`
3. Update RLS policies to use `auth.uid()` instead of `current_setting('app.current_user_id')`
4. Integrate invite validation into signup process

## Database Schema

All tables have RLS enabled. The schema includes:

### Core Tables
- ✅ users
- ✅ invited_emails
- ✅ password_reset_tokens
- ✅ plans
- ✅ subscriptions
- ✅ subscription_payments
- ✅ payment_channels
- ✅ owner_support_config

### Social & Spaces
- ✅ friend_requests
- ✅ friendships
- ✅ spaces
- ✅ space_members

### Financial
- ✅ wallets
- ✅ wallet_members
- ✅ categories
- ✅ transactions
- ✅ shared_groups
- ✅ shared_group_participants
- ✅ income_sources
- ✅ fx_preferences
- ✅ exchange_rates
- ✅ bills
- ✅ loans_given
- ✅ loan_payments
- ✅ goals
- ✅ goal_contributions

### Gamification
- ✅ notifications
- ✅ daily_moods
- ✅ achievements
- ✅ user_achievements
- ✅ challenges
- ✅ user_challenges
- ✅ transaction_monthly_summaries

## Test Data

### Plans
- **Local Lite** (Free): 3 wallets, local-only
- **Cloud Pro** (₱299/month): 10 wallets, cloud sync, sharing

### Invited Emails
- user@test.com (Cloud Pro, 30 days)
- demo@test.com (Cloud Pro, 90 days)

### Default Categories
15+ categories for income and expenses are pre-seeded.

### Achievements & Challenges
10 achievements and 4 challenges are pre-loaded.

## Known Limitations

1. **Password Hashing in Browser**: For demo only. Use Supabase Auth in production.
2. **RLS Context**: Requires setting `app.current_user_id` manually.
3. **No Email Verification**: Signup is instant without email confirmation.
4. **Limited Error Handling**: Some edge cases need more robust error messages.
5. **No Rate Limiting**: Login attempts are not rate-limited yet.

## Features Implemented

### ✅ Phase 1 (Current)
- Database schema with all tables
- User authentication (signup, login)
- Protected routes
- Dashboard with metrics
- Profile management
- Bottom navigation
- PWA manifest
- Responsive design
- Welcome banner

### 🔜 Phase 2 (Coming Next)
- Wallet CRUD operations
- Transaction creation
- Category selection
- Bill management
- Loan tracking
- Goal setting
- Calendar view
- Analytics charts

### 🔜 Phase 3 (Advanced)
- Friends and QR codes
- Shared wallets
- Spaces management
- Gamification logic
- Admin dashboard
- Payment workflow
- Onboarding flow
- Offline sync

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Type check**: `npm run typecheck`
3. **Build**: `npm run build`
4. **Lint**: `npm run lint`

## Architecture Decisions

### Why Custom Auth?
To demonstrate the complete flow without requiring Supabase Auth setup. Easy to swap for real auth.

### Why LocalStorage?
For MVP session management. Can be upgraded to HTTP-only cookies + JWT.

### Why This Structure?
- Services layer for business logic
- Context for global state
- Types for TypeScript safety
- Component modularity

## Security Considerations

⚠️ **This is a demonstration project**. For production:

1. Use Supabase Auth or similar
2. Implement proper session management
3. Add CAPTCHA on auth forms
4. Rate limit all endpoints
5. Validate all inputs server-side
6. Use environment-specific secrets
7. Enable audit logging
8. Add security headers
9. Implement CSRF protection
10. Regular security audits

## Next Steps

To continue development:

1. Implement wallet creation UI
2. Add transaction form
3. Connect dashboard to real data
4. Build analytics with Recharts
5. Implement local storage service for offline mode
6. Add Edge Functions for complex operations
7. Create admin dashboard
8. Build onboarding flow

Happy coding! 🚀
