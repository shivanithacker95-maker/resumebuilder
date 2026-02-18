# Global AI Resume Builder + Cover Letter Generator

A production-ready MVP web application for creating professional resumes and cover letters powered by Claude AI.

## Features

- ✨ AI-powered resume bullet point rewriting
- 📄 Multiple professional templates (ATS-friendly)
- 🌍 Multi-language support (English, Hindi, Spanish)
- 💳 Global payments (Stripe + Razorpay)
- 🔒 Secure authentication (Google OAuth)
- 📊 Impact metrics for experienced software engineers
- 🎯 Profession and level-specific guidance
- 📱 Responsive design
- 🔐 Secure PDF storage with signed URLs

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Auth.js (NextAuth) with Google OAuth
- **Database**: PostgreSQL + Prisma ORM
- **AI**: Anthropic Claude API
- **Payments**: Stripe (global) + Razorpay (India)
- **PDF Generation**: Playwright (server-side)
- **Storage**: AWS S3 or Cloudflare R2
- **i18n**: next-intl

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database (local or managed)
- Google OAuth credentials
- Anthropic API key
- Stripe account
- Razorpay account (for India payments)
- AWS S3 or Cloudflare R2 bucket

## Local Development Setup

### 1. Clone and Install

\`\`\`bash
git clone <your-repo>
cd resumebuilder
npm install
\`\`\`

### 2. Database Setup

Create a PostgreSQL database:

\`\`\`bash
# Local PostgreSQL
createdb resumebuilder

# Or use a managed service like Vercel Postgres, Supabase, or Railway
\`\`\`

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in all values:

\`\`\`bash
cp .env.example .env
\`\`\`

Required environment variables:

#### Database
\`\`\`
DATABASE_URL="postgresql://user:password@localhost:5432/resumebuilder"
\`\`\`

#### Authentication

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

\`\`\`
AUTH_SECRET="<generate with: openssl rand -base64 32>"
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
NEXTAUTH_URL="http://localhost:3000"
\`\`\`

#### Anthropic Claude API

Get your API key from [Anthropic Console](https://console.anthropic.com/)

\`\`\`
ANTHROPIC_API_KEY="sk-ant-api03-..."
\`\`\`

#### AWS S3 Setup

**Option A: AWS S3**

1. Create an S3 bucket in AWS
2. Create an IAM user with S3 access
3. Generate access keys

\`\`\`
S3_REGION="us-east-1"
S3_BUCKET_NAME="your-bucket-name"
S3_ACCESS_KEY_ID="your-access-key"
S3_SECRET_ACCESS_KEY="your-secret-key"
S3_ENDPOINT="" # Leave empty for AWS S3
\`\`\`

**Option B: Cloudflare R2** (Recommended - cheaper)

1. Go to Cloudflare Dashboard → R2
2. Create a bucket
3. Create API tokens with R2 access

\`\`\`
S3_REGION="auto"
S3_BUCKET_NAME="your-bucket-name"
S3_ACCESS_KEY_ID="your-r2-access-key"
S3_SECRET_ACCESS_KEY="your-r2-secret-key"
S3_ENDPOINT="https://<account-id>.r2.cloudflarestorage.com"
\`\`\`

#### Stripe Setup

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your API keys (test mode for development)
3. Create a product and price
4. Set up webhook endpoint: `https://yourdomain.com/api/payment/stripe/webhook`
5. Copy webhook secret

\`\`\`
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID="price_..." # Not used in MVP, price is hardcoded
\`\`\`

#### Razorpay Setup

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Get your test API keys
3. Set up webhook: `https://yourdomain.com/api/payment/razorpay/webhook`

\`\`\`
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="..."
RAZORPAY_WEBHOOK_SECRET="..."
\`\`\`

#### App Configuration

\`\`\`
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESUME_PRICE_USD=9.99
RESUME_PRICE_INR=499
\`\`\`

### 4. Database Migration

\`\`\`bash
npx prisma db push
\`\`\`

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`

## Deployment (Vercel)

### 1. Database

Set up a production PostgreSQL database:

- **Vercel Postgres** (recommended for Vercel)
- **Supabase**
- **Railway**
- **Neon**

### 2. Deploy to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

Or connect your GitHub repo to Vercel Dashboard.

### 3. Environment Variables

Add all environment variables in Vercel Dashboard → Settings → Environment Variables.

Update these for production:
- `NEXTAUTH_URL` → your production domain
- `DATABASE_URL` → production database
- Google OAuth redirect URIs → add production callback URL
- Stripe/Razorpay webhooks → update to production URLs

### 4. Stripe Webhook Setup

1. In Stripe Dashboard, create a webhook endpoint:
   - URL: `https://yourdomain.com/api/payment/stripe/webhook`
   - Events: `checkout.session.completed`
2. Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

### 5. Razorpay Webhook Setup

1. In Razorpay Dashboard, set webhook URL:
   - URL: `https://yourdomain.com/api/payment/razorpay/webhook`
2. Copy webhook secret to `RAZORPAY_WEBHOOK_SECRET`

### 6. Google OAuth Production Setup

1. Add production callback URL: `https://yourdomain.com/api/auth/callback/google`
2. Update authorized domains in Google Cloud Console

## Project Structure

\`\`\`
resumebuilder/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── api/              # API routes
│   │   │   ├── auth/         # Authentication
│   │   │   ├── resume/       # Resume CRUD + PDF
│   │   │   ├── cover-letter/ # Cover letter generation
│   │   │   ├── payment/      # Stripe + Razorpay
│   │   │   └── ai/           # AI rewrite endpoint
│   │   ├── dashboard/        # User dashboard
│   │   ├── resume/           # Resume builder flow
│   │   ├── cover-letter/     # Cover letter creator
│   │   ├── auth/             # Auth pages
│   │   ├── privacy/          # Privacy policy
│   │   ├── terms/            # Terms of service
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Landing page
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── ui/               # shadcn/ui components
│   ├── lib/
│   │   ├── prisma.ts         # Prisma client
│   │   ├── s3.ts             # S3/R2 operations
│   │   ├── ai.ts             # Claude API integration
│   │   ├── pdf.ts            # PDF generation
│   │   ├── rate-limit.ts     # Rate limiting
│   │   └── utils.ts          # Utilities
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   ├── auth.ts               # Auth.js configuration
│   ├── middleware.ts         # Next.js middleware
│   └── i18n.ts               # Internationalization
├── messages/                  # Translation files
│   ├── en.json
│   ├── hi.json
│   └── es.json
├── .env.example              # Environment template
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
\`\`\`

## Key Features Implementation

### AI Rewrite Logic

- Located in: `src/lib/ai.ts`
- Rate limited: 10 requests per minute
- For Software/IT + Experienced: Returns missing metrics questions if no metrics provided
- Never fabricates numbers

### Payment Flow

**Stripe (Global)**:
1. User clicks "Pay with Card"
2. Backend creates Stripe Checkout session
3. User redirected to Stripe
4. On success, Stripe sends webhook
5. Webhook verifies signature and unlocks resume

**Razorpay (India)**:
1. User clicks "Pay with UPI"
2. Backend creates Razorpay order
3. Frontend shows Razorpay modal
4. User completes payment
5. Frontend sends payment details to backend
6. Backend verifies signature and unlocks resume

### PDF Security

- PDFs stored in private S3/R2 bucket
- Signed URLs expire in 5 minutes
- User ownership verified before generating URL
- Preview PDFs have watermark

### Multi-Language

- UI translations only (not resume content)
- Uses next-intl middleware
- Supports: English, Hindi, Spanish
- Auto-detects browser language

## Rate Limiting

- AI rewrite: 10 requests/minute per user
- Cover letter generation: 5 requests/hour per user
- In-memory rate limiting (use Redis for production scale)

## Security Checklist

- ✅ HTTPS enforced (by hosting)
- ✅ HTTP-only cookies for sessions
- ✅ Zod validation on all API inputs
- ✅ Strict user ownership checks
- ✅ Webhook signature verification
- ✅ Rate limiting on AI endpoints
- ✅ No public S3 access
- ✅ Signed URLs with expiration
- ✅ UUIDs (no sequential IDs)

## Common Issues

### Playwright Installation

If PDF generation fails, install Playwright browsers:

\`\`\`bash
npx playwright install chromium
\`\`\`

### Database Connection

Check your DATABASE_URL format:

\`\`\`
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
\`\`\`

### OAuth Redirect Mismatch

Ensure Google OAuth authorized redirect URIs match exactly:
- Development: `http://localhost:3000/api/auth/callback/google`
- Production: `https://yourdomain.com/api/auth/callback/google`

### Stripe Webhook Testing

Use Stripe CLI for local webhook testing:

\`\`\`bash
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook
\`\`\`

## License

MIT

## Support

For issues, please file a GitHub issue with:
- Environment (local/production)
- Error message
- Steps to reproduce
