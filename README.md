# Budget Tracker Pro

A comprehensive multi-tenant budget tracking and financial management SaaS application with cloud sync capabilities, gamification, and social features.

## Features

### Core Features
- Multi-tenant architecture with owner/admin dashboard
- Cloud-sync and local-only modes
- Wallet management (Bank, Cash, E-Wallet, Credit)
- Transaction tracking with categories
- Bills, loans, and goals management
- Income sources with FX conversion
- Social features (friends, shared wallets, spaces)
- Gamification (achievements, challenges, mood tracking)
- Mobile-first responsive design with PWA support

### User Roles
- **Owner/Admin**: Manage users, plans, subscriptions, and payments
- **User**: Personal and shared budget tracking

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Routing**: React Router v7
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Custom email/password with bcrypt
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Utils**: date-fns

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. The environment variables are already configured in `.env`

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Test Accounts

### Sign Up
Use one of these pre-approved emails to create an account:
- `user@test.com` (Cloud Pro plan, 30 days)
- `demo@test.com` (Cloud Pro plan, 90 days)

During signup, you'll need to provide:
- Full name
- Username
- Contact number
- Password (min 8 characters)

## Database Schema

### Core Tables
- `users` - User accounts and profiles
- `plans` - Subscription plans
- `subscriptions` - User subscriptions
- `wallets` - Financial accounts
- `transactions` - All financial transactions
- `categories` - Income/expense categories
- `bills` - Recurring and one-time bills
- `loans_given` - Money lent to others
- `goals` - Savings goals
- `spaces` - Multi-user workspaces
- `friendships` - Social connections
- `achievements` - Gamification badges
- `challenges` - User challenges

### Default Plans
1. **Local Lite** (Free)
   - 3 wallets
   - Local-only storage
   - Basic features

2. **Cloud Pro** (₱299/month)
   - 10 wallets
   - Cloud sync + multi-device
   - 5 spaces with 10 members each
   - Advanced analytics
   - Sharing features
   - Gamification

## Architecture

### Data Storage Strategy
- **Cloud-enabled users**: Data stored in Supabase with local cache
- **Local-only users**: Financial data only in browser localStorage
- Auth and subscriptions always in cloud

### Security
- Row Level Security (RLS) on all tables
- Bcrypt password hashing
- Rate limiting on auth endpoints
- Data isolation per user and space

## Project Structure

```
src/
├── components/
│   ├── auth/          # Login, Signup
│   ├── dashboard/     # Main dashboard
│   ├── wallets/       # Wallet management
│   ├── profile/       # User profile
│   ├── layout/        # Navigation, ProtectedRoute
│   └── common/        # Shared components
├── context/
│   └── AppContext.tsx # Global state
├── services/
│   └── authService.ts # Authentication logic
├── lib/
│   └── supabase.ts    # Supabase client
├── types/
│   └── index.ts       # TypeScript types
└── App.tsx            # Main app with routing
```

## Future Enhancements

The following features are planned but not yet implemented:
- Onboarding flow with wallet setup
- Transaction creation and editing
- Calendar view
- Analytics with charts
- Friends management with QR codes
- Shared wallets and spaces
- Bill reminders
- Loan payment tracking
- Goal contributions
- Money health score calculation
- Daily mood tracking
- Achievement unlocking
- Challenge progress
- Weekly money story
- Admin dashboard
- Payment approval workflow
- Monthly review
- Data export
- Account deletion

## Development

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

### Build
```bash
npm run build
```

## License

Private - All rights reserved
