# Quick Setup Guide

## Step-by-Step Local Development Setup

### 1. Prerequisites Check

\`\`\`bash
node --version  # Should be 18+
npm --version
psql --version  # PostgreSQL
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Setup PostgreSQL

**Option A: Local PostgreSQL**
\`\`\`bash
# macOS
brew install postgresql
brew services start postgresql
createdb resumebuilder

# Ubuntu/Debian
sudo apt-get install postgresql
sudo systemctl start postgresql
sudo -u postgres createdb resumebuilder
\`\`\`

**Option B: Use Supabase (Free)**
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string from Settings → Database

### 4. Get Google OAuth Credentials

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project → "Resume Builder"
3. Enable APIs → "Google+ API"
4. Create Credentials → "OAuth 2.0 Client ID"
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Copy Client ID and Client Secret

### 5. Get Anthropic API Key

1. Visit [console.anthropic.com](https://console.anthropic.com/)
2. Create account / Sign in
3. Generate API key
4. Copy key (starts with `sk-ant-`)

### 6. Setup S3 Storage

**Easiest: Cloudflare R2 (Free tier)**

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. R2 → Create bucket → "resume-pdfs"
3. Manage R2 API Tokens → Create API Token
4. Copy Access Key ID, Secret Access Key, and Account ID

Your endpoint will be: `https://<account-id>.r2.cloudflarestorage.com`

### 7. Setup Stripe (Test Mode)

1. Visit [dashboard.stripe.com](https://dashboard.stripe.com/)
2. Create account (stay in Test mode)
3. Developers → API Keys → Copy "Secret key" and "Publishable key"
4. For webhooks (later): Developers → Webhooks → Add endpoint

### 8. Setup Razorpay (Test Mode)

1. Visit [dashboard.razorpay.com](https://dashboard.razorpay.com/)
2. Sign up
3. Settings → API Keys → Generate Test Keys
4. Copy Key ID and Key Secret

### 9. Create .env File

\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` with your values:

\`\`\`env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/resumebuilder"

# Auth
AUTH_SECRET="$(openssl rand -base64 32)"  # Run this command to generate
AUTH_GOOGLE_ID="<your-google-client-id>"
AUTH_GOOGLE_SECRET="<your-google-client-secret>"
NEXTAUTH_URL="http://localhost:3000"

# Anthropic
ANTHROPIC_API_KEY="sk-ant-..."

# S3/R2
S3_REGION="auto"
S3_BUCKET_NAME="resume-pdfs"
S3_ACCESS_KEY_ID="<r2-access-key>"
S3_SECRET_ACCESS_KEY="<r2-secret>"
S3_ENDPOINT="https://<account-id>.r2.cloudflarestorage.com"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."  # Leave empty for now

# Razorpay
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="..."
RAZORPAY_WEBHOOK_SECRET=""  # Leave empty for now

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESUME_PRICE_USD=9.99
RESUME_PRICE_INR=499
\`\`\`

### 10. Initialize Database

\`\`\`bash
npx prisma db push
\`\`\`

### 11. Install Playwright

\`\`\`bash
npx playwright install chromium
\`\`\`

### 12. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit: http://localhost:3000

### 13. Test the Flow

1. Click "Sign in with Google"
2. Authorize the app
3. Click "Create New Resume"
4. Select profession, level, template
5. Fill in resume details
6. Test AI rewrite feature
7. Generate PDF preview (with watermark)

## Webhook Setup (For Payment Testing)

### Stripe Webhooks (Local Testing)

\`\`\`bash
# Install Stripe CLI
# macOS
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook

# Copy the webhook secret (whsec_...) to .env
\`\`\`

### Razorpay Webhooks (Local Testing)

Use [ngrok](https://ngrok.com/) to expose local server:

\`\`\`bash
ngrok http 3000

# Use the ngrok URL in Razorpay webhook settings
# Example: https://abc123.ngrok.io/api/payment/razorpay/webhook
\`\`\`

## Troubleshooting

### Database Connection Failed

Check:
- PostgreSQL is running: `pg_isready`
- DATABASE_URL is correct
- Database exists: `psql -l | grep resumebuilder`

### Google OAuth Error

Check:
- Redirect URI exactly matches (including http/https)
- Credentials are from correct Google Cloud project
- Google+ API is enabled

### Playwright Error

\`\`\`bash
# Reinstall browsers
npx playwright install --force chromium
\`\`\`

### Port 3000 Already in Use

\`\`\`bash
# Find process
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
\`\`\`

## Next Steps

Once local development works:
1. Test full payment flow with Stripe test cards
2. Test Razorpay with test credentials
3. Test AI features with different professions/levels
4. Test PDF generation and download
5. Deploy to Vercel (see README.md)

## Test Payment Cards

**Stripe Test Cards:**
- Success: `4242 4242 4242 4242`
- Declined: `4000 0000 0000 0002`
- Expires: Any future date (e.g., 12/34)
- CVC: Any 3 digits

**Razorpay Test Cards:**
- Success: `4111 1111 1111 1111`
- Use any future expiry and CVV

## Support

- GitHub Issues: [your-repo]/issues
- Documentation: README.md
- Stripe Docs: docs.stripe.com
- Next.js Docs: nextjs.org/docs
