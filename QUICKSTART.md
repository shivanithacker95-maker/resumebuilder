# ⚡ Quick Start - Get Running in 10 Minutes

This guide gets you running locally as fast as possible with minimal setup.

## 1. Install Dependencies (1 min)

\`\`\`bash
npm install
npx playwright install chromium
\`\`\`

## 2. Quick Database Setup (2 min)

**Option A: Use Supabase (Easiest - No local install)**

1. Go to [supabase.com](https://supabase.com) → Sign up (free)
2. Create new project → Wait 2 minutes for provisioning
3. Copy the connection string from Settings → Database → Connection string → URI

**Option B: Local PostgreSQL**

\`\`\`bash
# macOS
brew install postgresql
brew services start postgresql
createdb resumebuilder

# Your DATABASE_URL will be:
# postgresql://YOUR_USERNAME@localhost:5432/resumebuilder
\`\`\`

## 3. Get Required API Keys (5 min)

### Google OAuth (Required)
1. [console.cloud.google.com](https://console.cloud.google.com)
2. Create project → Enable Google+ API
3. Create OAuth credentials → Web application
4. Add redirect: `http://localhost:3000/api/auth/callback/google`
5. Copy Client ID and Secret

### Anthropic API (Required)
1. [console.anthropic.com](https://console.anthropic.com)
2. Create account → Generate API key
3. Copy the key (starts with `sk-ant-`)

### Cloudflare R2 (Required - Free Storage)
1. [dash.cloudflare.com](https://dash.cloudflare.com)
2. R2 → Create bucket → "resume-pdfs"
3. Manage R2 API Tokens → Create token
4. Copy Access Key ID, Secret, and Account ID

### Stripe (Required)
1. [dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up → Stay in test mode
3. Developers → API keys → Copy secret key

### Razorpay (Optional for now)
Can skip for initial testing, only needed for India payments.

## 4. Configure Environment (1 min)

\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` with your values:

\`\`\`env
# Database (use your Supabase URL or local)
DATABASE_URL="postgresql://..."

# Auth (generate secret, add Google credentials)
AUTH_SECRET="$(openssl rand -base64 32)"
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

# Razorpay (optional)
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""
RAZORPAY_WEBHOOK_SECRET=""

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESUME_PRICE_USD=9.99
RESUME_PRICE_INR=499
\`\`\`

## 5. Initialize Database (30 sec)

\`\`\`bash
npx prisma db push
\`\`\`

## 6. Run! (10 sec)

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

## ✅ Test the App

1. Click "Sign in with Google"
2. Authorize the app
3. Click "Create New Resume"
4. Select: Software / IT → Experienced → ATS Simple
5. Fill in your details
6. Try the "AI Rewrite" button on a bullet point
7. Click "Generate PDF Preview"
8. See preview with watermark

## 💳 Test Payments (Optional)

### Enable Stripe Webhooks Locally

\`\`\`bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login and forward webhooks
stripe login
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook

# Copy the webhook secret (whsec_xxx) to .env
# Restart your dev server
\`\`\`

### Test Payment

1. Generate a resume preview
2. Click "Download" → "Pay with Card"
3. Use test card: `4242 4242 4242 4242`
4. Expiry: Any future date (e.g., 12/34)
5. CVC: Any 3 digits
6. Complete payment
7. Download PDF without watermark

## 🐛 Troubleshooting

### "Database connection failed"
- Check DATABASE_URL is correct
- Ensure PostgreSQL is running (if local)
- Test connection: `psql $DATABASE_URL`

### "Google OAuth error"
- Verify redirect URI exactly matches
- Check Google Cloud Console → Credentials
- Ensure Google+ API is enabled

### "Playwright error"
- Run: `npx playwright install chromium --force`

### Port 3000 in use
- Run on different port: `npm run dev -- -p 3001`
- Update NEXTAUTH_URL in .env

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [SETUP.md](SETUP.md) for detailed setup
- See [DEPLOYMENT.md](DEPLOYMENT.md) to go to production
- View [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for complete feature list

## 🎉 That's It!

You now have a fully functional AI Resume Builder running locally!

For production deployment, follow [DEPLOYMENT.md](DEPLOYMENT.md).
