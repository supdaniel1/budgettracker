# Features Overview

## 🎯 Project Vision

A **multi-tenant, mobile-first, offline-capable Budget Tracker SaaS** that is:
- Clean, minimalist, modern, and "luxury"
- Extremely user-friendly for non-technical and older users
- Powerful enough for freelancers, business owners, couples, families, and small companies
- Uses gamification and behavior design to drive consistent usage and real savings

## 🏗️ Architecture

### Multi-Tenant Design
- Single backend instance serving many users
- Strict data isolation per user and per space
- Owner/Admin can manage all users and subscriptions
- Users get their own isolated data environment

### Two Data Modes

#### Local-Only Mode (Local Lite Plan)
- Financial data stored only on device (localStorage/IndexedDB)
- No cloud sync, no multi-device, no sharing
- Auth and subscription remain in cloud
- Perfect for privacy-focused users on a budget

#### Cloud-Enabled Mode (Cloud Pro Plan)
- Financial data in Supabase with local cache
- Multi-device sync
- Sharing features (friends, spaces, shared wallets)
- Advanced analytics
- Automatic backups

## 🔐 Security & Auth

### Current Implementation
- ✅ Email + password authentication
- ✅ Bcrypt password hashing
- ✅ Row Level Security on all tables
- ✅ Invite-only signup (email whitelist)
- ✅ Subscription validation on login
- ✅ Protected routes

### Future Enhancements
- 🔜 Rate limiting
- 🔜 CAPTCHA after failed attempts
- 🔜 Password reset flow
- 🔜 Two-factor authentication
- 🔜 Session timeout
- 🔜 Audit logging

## 💰 Financial Features

### Wallets
- Multiple wallet types: Bank, Cash, E-Wallet, Credit
- Multi-currency support
- Balance tracking
- Reconciliation tools
- Shared wallets (cloud mode)

### Transactions
- Income, expenses, transfers
- Category-based organization
- Foreign currency with FX conversion
- Notes and attachments
- Shared transaction splitting

### Bills & Recurring Payments
- One-time and recurring bills
- Due date reminders
- Payment history
- Estimated vs actual tracking

### Loans
- Track money lent to others
- Payment schedules
- Reminders
- Full/partial payment tracking

### Goals
- Savings targets
- Progress tracking
- Contribution history
- Target date calculations

### Income Sources
- Recurring income tracking
- Multi-currency income
- FX conversion with buffer
- Automatic wallet allocation

## 📊 Analytics & Insights

### Dashboard Cards
1. **Money Coach Insight**: One dynamic sentence about your finances
2. **Money Health Score**: 0-100 score with explanation
3. **Daily Digest**: Quick overview of today's activity
4. **Daily Cashflow**: Today's in/out with 7-day sparkline
5. **Safe-to-Spend**: Available funds after bills and goals
6. **Upcoming Bills**: Next 7 days
7. **Top Spending Categories**: Today and this week
8. **Wallet Health**: Balance status and reconciliation alerts
9. **Loans Summary**: Money others owe you
10. **Goals Progress**: Top goals with progress bars
11. **Income Streak**: Daily income tracking
12. **No-Spend & Habits**: Streak tracking
13. **Runway**: "Money will last X days" calculation
14. **Money Mood**: Daily mood check-in
15. **Challenges & Achievements**: Active progress
16. **Weekly Money Story**: Story-style summary

### Analytics Views
- Spending by category (charts)
- Income by source
- Wallet trends
- Goal progress
- Mood vs spending correlation
- Custom date ranges

### Calendar
- Monthly/weekly view
- Color-coded transactions
- Bill due dates
- Goal milestones

## 👥 Social Features (Cloud Mode)

### Friends
- Add via QR code scanning
- Friend requests workflow
- View friends' public profiles

### Shared Wallets
- Multiple users with roles (Owner, Editor, Viewer)
- Real-time balance updates
- Transaction permissions

### Spaces
- Family, company, or project workspaces
- Shared budgets and goals
- Member roles and permissions
- Space-scoped analytics

### Shared Transactions
- Split bills equally or custom
- Approval workflow
- Settlement tracking

## 🎮 Gamification

### Achievements
- First expense logged
- 7-day streak
- 30-day streak
- First goal created
- Goal completed
- No-spend days
- Saved 20% of income
- Loan fully repaid
- Challenge completed

### Challenges
- No delivery for 3 days
- Coffee budget cap
- Save target amount
- Log every day for a week
- Category spending limits
- Custom challenges

### Streaks
- Logging streak
- No-spend streak
- Income days tracking

### Money Mood
- Daily mood check-in
- 4 levels: Stressed, Neutral, Okay, Confident
- Mood vs spending analytics

### Weekly Money Story
- Full-screen story slides
- Weekly summary
- Exportable image cards
- Shareable achievements

## 👔 Owner/Admin Features

### Dashboard
- Total user count
- Active vs inactive subscriptions
- MRR (Monthly Recurring Revenue)
- Recent signups
- Growth charts

### User Management
- View all users
- User details and activity
- Change plans
- Extend/suspend subscriptions
- Override cloud sync settings

### Plan Management
- Create/edit plans
- Set pricing and features
- Configure cloud sync flag
- Set wallet/space limits
- Feature toggles

### Payment Management
- View payment submissions
- Approve/reject payments
- Payment channels (QR codes)
- Payment instructions

### Support Settings
- Configure support links
- Messenger, Facebook, Instagram, Email

### Metrics
- Active users over time
- MRR trends
- Churn analysis
- Feature usage statistics
- Average health score

## 📱 UI/UX Design

### Design Principles
- **Mobile-First**: Optimized for phones and tablets
- **Clean & Minimal**: No clutter, clear hierarchy
- **Modern**: Smooth animations and transitions
- **Luxury Feel**: Premium aesthetics
- **No Emojis**: Proper iconography only (Lucide React)

### Color System
- **Primary**: Emerald green (#10B981)
- **Secondary**: Teal (#14B8A6)
- **Neutrals**: Gray scale
- **Status**: Red (danger), Amber (warning), Blue (info)

### Navigation
- Bottom nav bar (5 items): Home, Wallets, Calendar, Analytics, Profile
- Active tab indicator with animation
- Context selector (Personal / Space)
- Notification bell with badge

### Modes
- **Simple Mode**: Minimal dashboard, basic features
- **Pro Mode**: Full dashboard, advanced metrics

### Themes
- Light (default)
- Dark
- Forest
- Rose Gold

## 🔄 Data Management

### Sync Strategy
- Cloud users: Background sync every 5 min
- Local cache: Last 90 days of transactions
- Offline queue: Pending changes when offline
- Conflict resolution: Last write wins

### Archival
- Monthly summaries for old data
- Configurable retention periods
- Export before trimming
- Owner can configure archival policies

### Export
- CSV format
- JSON format
- Date range selection
- All entities included

### Backup
- Automatic cloud backups (cloud mode)
- Manual export anytime
- Pre-deletion export prompt

## 📈 Performance

### Optimization
- Lazy loading
- Pagination on lists
- Cached dashboard data
- Efficient queries with indexes
- Compressed local storage

### Mobile Optimization
- Touch-friendly tap targets (min 44px)
- Swipe gestures
- Fast page transitions
- Reduced motion option
- Optimized images

### PWA Features
- Installable on home screen
- Offline support
- Push notifications (future)
- Background sync (future)

## 🚀 Roadmap

### Phase 1: MVP (Current)
- ✅ Database schema
- ✅ Authentication
- ✅ Dashboard skeleton
- ✅ Profile management
- ✅ Navigation

### Phase 2: Core Features
- 🔜 Wallet CRUD
- 🔜 Transaction logging
- 🔜 Categories
- 🔜 Bills
- 🔜 Goals
- 🔜 Basic analytics

### Phase 3: Advanced
- 🔜 Loans module
- 🔜 Income sources
- 🔜 FX conversion
- 🔜 Calendar view
- 🔜 Advanced analytics with charts

### Phase 4: Social
- 🔜 Friends via QR
- 🔜 Shared wallets
- 🔜 Spaces
- 🔜 Shared transactions

### Phase 5: Gamification
- 🔜 Achievements engine
- 🔜 Challenges system
- 🔜 Mood tracking
- 🔜 Weekly story
- 🔜 Health score calculation

### Phase 6: Admin
- 🔜 Owner dashboard
- 🔜 User management UI
- 🔜 Payment approval
- 🔜 Metrics charts
- 🔜 Support config

### Phase 7: Polish
- 🔜 Onboarding flow
- 🔜 Tutorials
- 🔜 Help center
- 🔜 Error handling
- 🔜 Loading states

### Phase 8: Scale
- 🔜 Edge functions
- 🔜 Email notifications
- 🔜 Push notifications
- 🔜 Webhooks
- 🔜 API for integrations

## 🎨 Component Library

### Current Components
- Login / Signup forms
- Dashboard cards
- Bottom navigation
- Profile screen
- Welcome banner
- Coming soon placeholder
- Protected route wrapper

### Planned Components
- Wallet card
- Transaction list item
- Transaction form
- Category selector
- Date range picker
- Chart components (recharts)
- Modal dialogs
- Bottom sheets
- FAB (Floating Action Button)
- QR code scanner
- Achievement badge
- Progress bar
- Health score gauge
- Mood selector
- Story viewer
- Calendar grid
- Bill reminder card
- Goal progress card
- Loan card
- Friend card
- Space card
- Payment submission form
- Admin user table
- Metrics dashboard

## 📝 Data Models

See the full schema in the migrations. Key models:
- **User**: Profile, preferences, role
- **Plan**: Features, pricing, limits
- **Subscription**: Active plan for user
- **Wallet**: Account with balance
- **Transaction**: Financial movement
- **Category**: Transaction classification
- **Bill**: Recurring or one-time payment
- **Loan**: Money lent out
- **Goal**: Savings target
- **Space**: Shared workspace
- **Friendship**: User connections
- **Achievement**: Unlockable badge
- **Challenge**: Time-bound goal

---

This is a comprehensive foundation for a production-ready budget tracking SaaS. The architecture supports scaling from individual users to multi-user organizations while maintaining strict data isolation and flexible sync modes.
