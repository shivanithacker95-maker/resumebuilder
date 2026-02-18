# Deployment Guide - Vercel Production

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Database migrations work
- [ ] Google OAuth configured for production domain
- [ ] Stripe production keys ready
- [ ] Razorpay production keys ready
- [ ] Production database provisioned
- [ ] S3/R2 bucket created and configured

## Production Database Setup

### Option 1: Vercel Postgres (Recommended)

\`\`\`bash
# In your Vercel project dashboard
1. Storage → Create Database → Postgres
2. Copy DATABASE_URL environment variable
\`\`\`

### Option 2: Supabase

\`\`\`bash
1. Create production project at supabase.com
2. Copy connection string from Settings → Database
3. Use connection pooling URL for production
\`\`\`

### Option 3: Railway / Neon

Both offer managed PostgreSQL with generous free tiers.

## Vercel Deployment

### 1. Install Vercel CLI

\`\`\`bash
npm i -g vercel
\`\`\`

### 2. Link Project

\`\`\`bash
vercel login
vercel link
\`\`\`

### 3. Set Environment Variables

**Option A: Via CLI**

\`\`\`bash
# Database
vercel env add DATABASE_URL

# Auth
vercel env add AUTH_SECRET
vercel env add AUTH_GOOGLE_ID
vercel env add AUTH_GOOGLE_SECRET
vercel env add NEXTAUTH_URL

# Anthropic
vercel env add ANTHROPIC_API_KEY

# S3/R2
vercel env add S3_REGION
vercel env add S3_BUCKET_NAME
vercel env add S3_ACCESS_KEY_ID
vercel env add S3_SECRET_ACCESS_KEY
vercel env add S3_ENDPOINT

# Stripe
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_PUBLISHABLE_KEY
vercel env add STRIPE_WEBHOOK_SECRET

# Razorpay
vercel env add RAZORPAY_KEY_ID
vercel env add RAZORPAY_KEY_SECRET
vercel env add RAZORPAY_WEBHOOK_SECRET

# App
vercel env add NEXT_PUBLIC_APP_URL
vercel env add RESUME_PRICE_USD
vercel env add RESUME_PRICE_INR
\`\`\`

**Option B: Via Dashboard**

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add all variables from .env.example
3. Select "Production" environment

### 4. Update Production URLs

Important environment variable values for production:

\`\`\`env
NEXTAUTH_URL="https://yourdomain.vercel.app"
NEXT_PUBLIC_APP_URL="https://yourdomain.vercel.app"
\`\`\`

### 5. Deploy

\`\`\`bash
vercel --prod
\`\`\`

Or push to GitHub main branch (if connected).

## Post-Deployment Configuration

### 1. Google OAuth Production Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Credentials → Edit OAuth Client
4. Add authorized redirect URI:
   \`\`\`
   https://yourdomain.vercel.app/api/auth/callback/google
   \`\`\`
5. Add authorized JavaScript origins:
   \`\`\`
   https://yourdomain.vercel.app
   \`\`\`

### 2. Stripe Production Setup

**Switch to Live Mode:**

1. Stripe Dashboard → Toggle "Test mode" OFF
2. Get live API keys → Replace in Vercel env vars
3. Create webhook endpoint:
   - URL: `https://yourdomain.vercel.app/api/payment/stripe/webhook`
   - Events to send: `checkout.session.completed`
4. Copy webhook signing secret → Update `STRIPE_WEBHOOK_SECRET`

**Create Product:**

1. Products → Add Product
2. Name: "Resume Download"
3. Price: $9.99 USD
4. One-time payment

### 3. Razorpay Production Setup

**Switch to Live Mode:**

1. Complete KYC verification
2. Switch to Live mode
3. Generate live API keys
4. Update Vercel env vars with live keys

**Setup Webhook:**

1. Settings → Webhooks
2. Add webhook URL: `https://yourdomain.vercel.app/api/payment/razorpay/webhook`
3. Events: `payment.authorized`, `payment.failed`
4. Copy webhook secret → Update env var

### 4. Database Migration

\`\`\`bash
# Run migrations
vercel env pull .env.production.local
npx prisma db push
\`\`\`

Or set up in Vercel Dashboard:
- Settings → General → Build & Development Settings
- Build Command: `prisma generate && next build`

### 5. Custom Domain (Optional)

1. Vercel Dashboard → Domains
2. Add your domain
3. Update DNS records as instructed
4. Update all environment variables with new domain
5. Update Google OAuth, Stripe, Razorpay webhooks

## Vercel Configuration

Create `vercel.json` (optional):

\`\`\`json
{
  "buildCommand": "prisma generate && next build",
  "framework": "nextjs",
  "regions": ["iad1"],
  "env": {
    "DATABASE_URL": "@database_url"
  }
}
\`\`\`

## Performance Optimization

### 1. Enable Edge Runtime (Optional)

For API routes that don't need Node.js:

\`\`\`typescript
// Add to API routes
export const runtime = 'edge';
\`\`\`

### 2. Database Connection Pooling

For Prisma with serverless:

\`\`\`typescript
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL") // For migrations
}
\`\`\`

## Monitoring

### 1. Vercel Analytics

Enable in Dashboard → Analytics

### 2. Error Tracking

Consider adding:
- Sentry
- LogRocket
- Vercel Speed Insights

### 3. Database Monitoring

- Check connection pool usage
- Monitor query performance
- Set up alerts for slow queries

## Security Checklist

- [ ] All production API keys rotated
- [ ] Webhook secrets configured
- [ ] CORS configured if needed
- [ ] Rate limiting verified
- [ ] Database backups enabled
- [ ] S3 bucket permissions verified (private)
- [ ] Environment variables secured
- [ ] HTTPS enforced (automatic on Vercel)

## Testing Production

### 1. Authentication Flow

- [ ] Google sign-in works
- [ ] Session persists
- [ ] Sign out works

### 2. Resume Creation

- [ ] Create resume end-to-end
- [ ] AI rewrite works
- [ ] PDF preview generates
- [ ] Preview has watermark

### 3. Payment Flow

**Stripe:**
- [ ] Checkout redirects work
- [ ] Webhook receives events
- [ ] Resume unlocks after payment
- [ ] PDF downloads without watermark

**Razorpay:**
- [ ] Order creation works
- [ ] Payment modal appears
- [ ] Verification succeeds
- [ ] Resume unlocks

### 4. Security

- [ ] Can't access other users' resumes
- [ ] Signed URLs expire
- [ ] Webhook signatures verified
- [ ] Rate limiting works

## Rollback Plan

If deployment fails:

\`\`\`bash
# Revert to previous deployment
vercel rollback
\`\`\`

## Common Production Issues

### Database Connection Pool Exhausted

Increase connection limit or use connection pooling:

\`\`\`typescript
// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
})
\`\`\`

### Webhook Not Receiving Events

Check:
- Webhook URL is correct
- Webhook secret matches
- HTTPS (required)
- Firewall not blocking

Test webhook:
\`\`\`bash
# Stripe
stripe trigger checkout.session.completed

# Check Vercel logs for webhook delivery
\`\`\`

### PDF Generation Timeout

Vercel has 10s timeout for Hobby, 60s for Pro.

If needed:
- Optimize PDF generation
- Use background jobs
- Upgrade Vercel plan

## Cost Estimates

**Free Tier:**
- Vercel: Hobby ($0/month)
- Supabase: Free tier
- Cloudflare R2: 10GB free
- Total: $0/month for MVP

**Production Scale:**
- Vercel Pro: $20/month
- Database: $10-25/month
- Storage: ~$1/month
- Anthropic API: Pay per use (~$0.01 per resume)
- Stripe: 2.9% + $0.30 per transaction
- Razorpay: ~2% per transaction

## Support

For deployment issues:
- Vercel Docs: vercel.com/docs
- Vercel Support: vercel.com/support
- Community: github.com/vercel/next.js/discussions
