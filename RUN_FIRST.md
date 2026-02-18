# 🚀 RUN THIS FIRST - Quick Start

Welcome! Here's how to get the app running in **5 simple steps**:

## Step 1: Install Dependencies (2 minutes)

```bash
npm install
```

This installs all packages from package.json.

## Step 2: Install Playwright (1 minute)

```bash
npx playwright install chromium
```

This is needed for PDF generation.

## Step 3: Setup Environment File (1 minute)

```bash
cp .env.example .env
```

Now open `.env` and you'll need to fill in API keys. **Don't worry**, I'll show you where to get them.

## Step 4: Get Free API Keys (10-15 minutes)

### 🔑 Required Keys (must have these):

1. **Database** (Choose easiest option):
   - **EASIEST**: Go to [supabase.com](https://supabase.com) → Sign up → Create project → Copy connection string
   - OR use local PostgreSQL (if you have it installed)

2. **Google OAuth**:
   - Go to [console.cloud.google.com](https://console.cloud.google.com)
   - Create project → Enable Google+ API → Create OAuth credentials
   - Add redirect: `http://localhost:3000/api/auth/callback/google`
   - Copy Client ID and Secret

3. **Anthropic API** (for AI features):
   - [console.anthropic.com](https://console.anthropic.com) → Sign up → Generate key
   - Copy the key (starts with `sk-ant-`)

4. **Cloudflare R2** (free storage):
   - [dash.cloudflare.com](https://dash.cloudflare.com) → R2 → Create bucket
   - Create API token → Copy Access Key, Secret, Account ID

5. **Stripe** (payments - test mode is free):
   - [dashboard.stripe.com](https://dashboard.stripe.com) → Sign up → Copy test keys

### 📝 Fill in your .env:

```env
# Database (Supabase or local)
DATABASE_URL="postgresql://..."

# Auth
AUTH_SECRET="run-this-command-in-terminal: openssl rand -base64 32"
AUTH_GOOGLE_ID="xxx.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="GOCSPX-xxx"
NEXTAUTH_URL="http://localhost:3000"

# AI
ANTHROPIC_API_KEY="sk-ant-xxx"

# Storage (Cloudflare R2)
S3_REGION="auto"
S3_BUCKET_NAME="resume-pdfs"
S3_ACCESS_KEY_ID="xxx"
S3_SECRET_ACCESS_KEY="xxx"
S3_ENDPOINT="https://xxx.r2.cloudflarestorage.com"

# Stripe
STRIPE_SECRET_KEY="sk_test_xxx"
STRIPE_PUBLISHABLE_KEY="pk_test_xxx"
STRIPE_WEBHOOK_SECRET=""  # Leave empty for now

# Optional (can skip for now)
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""
RAZORPAY_WEBHOOK_SECRET=""

# App settings
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESUME_PRICE_USD=9.99
RESUME_PRICE_INR=499
```

## Step 5: Initialize Database & Run (1 minute)

```bash
# Create database tables
npx prisma db push

# Start the app!
npm run dev
```

**🎉 Open [http://localhost:3000](http://localhost:3000)**

---

## ✅ Test It Works

1. Click "Sign in with Google"
2. Authorize the app
3. Click "Create New Resume"
4. Fill in some details
5. Try the "AI Rewrite" button
6. Generate PDF preview

---

## 🧪 Want to Test Payments?

### Stripe Webhook Setup:

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe  # macOS
# or download from: https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook

# Copy the webhook secret (whsec_...) and add to .env
# Then restart: npm run dev
```

### Test Payment:

1. Generate a resume preview
2. Click "Download" → "Pay with Card"
3. Use test card: `4242 4242 4242 4242`
4. Expiry: `12/34`, CVC: `123`
5. Complete payment
6. Download PDF without watermark!

---

## 📚 Next Steps

- **Manual Testing**: See [TESTING.md](TESTING.md) for complete test scenarios
- **Automated Tests**: Run `npm test` (unit tests) or `npm run test:e2e` (E2E tests)
- **Detailed Setup**: See [SETUP.md](SETUP.md) for more details
- **Deploy to Production**: See [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 🆘 Common Issues

### "Database connection failed"
- Check DATABASE_URL in .env
- If using Supabase, make sure project is active

### "Google OAuth error"
- Verify redirect URI matches exactly
- Check Google+ API is enabled

### "Module not found"
- Run: `npm install` again
- Delete `node_modules` and `.next` folders, then reinstall

### Port 3000 in use
- Run on different port: `npm run dev -- -p 3001`
- Update NEXTAUTH_URL in .env to match

---

## 🎯 Quick Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm test             # Run unit tests
npm run test:e2e     # Run E2E tests
npx prisma studio    # Open database GUI
```

---

**Need help?** Check:
- [QUICKSTART.md](QUICKSTART.md) - 10-minute setup guide
- [TESTING.md](TESTING.md) - How to test all features
- [README.md](README.md) - Complete documentation

**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md)
