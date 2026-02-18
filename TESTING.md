# Testing Guide

## Manual Testing Checklist

### Prerequisites
```bash
npm install
npx playwright install chromium
cp .env.example .env
# Fill in .env with your API keys
npx prisma db push
npm run dev
```

## Manual Test Scenarios

### 1. Authentication Flow ✅

**Test: Sign In**
- [ ] Go to http://localhost:3000
- [ ] Click "Sign in with Google"
- [ ] Authorize with your Google account
- [ ] Verify redirect to /dashboard
- [ ] Check your email appears in header

**Test: Sign Out**
- [ ] Click "Sign Out" button
- [ ] Verify redirect to home page
- [ ] Try accessing /dashboard → should redirect to /auth/signin

**Expected Results:**
- ✅ Successful Google OAuth flow
- ✅ Session persists on refresh
- ✅ Protected routes redirect unauthenticated users

---

### 2. Resume Creation Flow ✅

**Test: Multi-Step Wizard**
- [ ] Sign in and go to /dashboard
- [ ] Click "Create New Resume"
- [ ] **Step 1**: Select "Software / IT" → Click Next
- [ ] **Step 2**: Select "Experienced" → Click Next
- [ ] **Step 3**: Select "ATS Simple" → Click "Start Building"
- [ ] Verify redirect to /resume/build with query params

**Test: Resume Form - Personal Info**
- [ ] Fill in all required fields:
  - Full Name: "John Doe"
  - Email: "john@example.com"
  - Phone: "+1234567890"
  - Location: "San Francisco, CA"
  - LinkedIn: "https://linkedin.com/in/johndoe"
  - GitHub: "https://github.com/johndoe"
- [ ] Verify validation errors for invalid email/phone

**Test: Experience Section (Software + Experienced)**
- [ ] Click "Add Experience"
- [ ] Fill in:
  - Job Title: "Senior Software Engineer"
  - Company: "Tech Corp"
  - Start Date: "Jan 2022"
  - Check "Currently working here"
- [ ] Add responsibility bullet: "Optimized API performance"
- [ ] **Check Impact Metrics fields appear** (Software + Experienced only)
- [ ] Fill metrics:
  - Performance Improvement: 50
  - Latency Before: 500
  - Latency After: 100
  - Throughput: 1000

**Test: AI Rewrite Feature**
- [ ] Enter bullet: "Made the system faster"
- [ ] Click "AI Rewrite"
- [ ] Verify loading state
- [ ] Check improved text appears
- [ ] Verify numbers are bolded if present
- [ ] Try clicking AI Rewrite 11 times → should see rate limit error

**Expected Results:**
- ✅ All form fields validate correctly
- ✅ Impact metrics show for Software/Experienced only
- ✅ AI rewrite improves text
- ✅ Rate limiting works (10 requests/minute)

---

### 3. PDF Generation ✅

**Test: Preview PDF**
- [ ] Fill resume with complete data
- [ ] Click "Generate PDF Preview"
- [ ] Wait for generation (may take 10-30 seconds)
- [ ] Click "Preview" button
- [ ] **Verify watermark appears** ("PREVIEW" text)
- [ ] Check all sections render correctly

**Expected Results:**
- ✅ PDF generates successfully
- ✅ Watermark visible on preview
- ✅ All data appears in PDF
- ✅ Formatting looks professional

---

### 4. Payment Flow - Stripe ✅

**Setup Stripe Webhooks:**
```bash
stripe login
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook
# Copy webhook secret to .env STRIPE_WEBHOOK_SECRET
# Restart dev server
```

**Test: Stripe Payment**
- [ ] Generate PDF preview
- [ ] Click "Download"
- [ ] Click "Pay with Card / Apple Pay / Google Pay"
- [ ] Verify redirect to Stripe Checkout
- [ ] Use test card: `4242 4242 4242 4242`
- [ ] Expiry: `12/34`
- [ ] CVC: `123`
- [ ] Complete payment
- [ ] Verify redirect back to app
- [ ] Check webhook received in Stripe CLI
- [ ] Click "Download" again
- [ ] **Verify NO watermark** in downloaded PDF

**Test: Failed Payment**
- [ ] Create new resume
- [ ] Try to pay with declined card: `4000 0000 0000 0002`
- [ ] Verify error message
- [ ] Resume should still be locked

**Expected Results:**
- ✅ Checkout session creates successfully
- ✅ Payment processes
- ✅ Webhook unlocks resume
- ✅ Download works without watermark
- ✅ Failed payments don't unlock

---

### 5. Payment Flow - Razorpay ✅

**Setup (India Payment Testing):**
- Need Razorpay test account
- Use test credentials in .env

**Test: Razorpay Payment**
- [ ] Generate PDF preview
- [ ] Click "Pay with UPI / Card / Netbanking"
- [ ] Razorpay modal should appear
- [ ] Use test card: `4111 1111 1111 1111`
- [ ] Complete payment
- [ ] Verify success message
- [ ] Resume should unlock

**Expected Results:**
- ✅ Razorpay order creates
- ✅ Payment modal appears
- ✅ Payment verification works
- ✅ Resume unlocks after payment

---

### 6. Cover Letter Generation ✅

**Test: Generate Cover Letter**
- [ ] Go to /dashboard
- [ ] Click "Create Cover Letter"
- [ ] Fill form:
  - Profession: "Software / IT"
  - Level: "Experienced"
  - Job Title: "Senior Backend Engineer"
  - Company: "Google"
  - Job Description: "Build scalable APIs..."
  - Tone: "Professional"
- [ ] Click "Generate"
- [ ] Wait for AI generation
- [ ] Verify 200-350 word cover letter
- [ ] Check "Keywords Matched" list
- [ ] Edit content if needed
- [ ] Save cover letter

**Test: Rate Limiting**
- [ ] Try generating 6 cover letters within 1 hour
- [ ] 6th request should be rate limited

**Expected Results:**
- ✅ Cover letter generates successfully
- ✅ Content is relevant to job description
- ✅ Keywords extracted correctly
- ✅ Rate limiting works (5 per hour)

---

### 7. Security Tests ✅

**Test: Ownership Validation**
- [ ] Sign in as User A
- [ ] Create a resume, note the resume ID in URL
- [ ] Sign out
- [ ] Sign in as User B (different Google account)
- [ ] Try to access User A's resume: `/resume/{user-a-resume-id}`
- [ ] **Should get 404 or unauthorized error**

**Test: Payment Bypass Attempt**
- [ ] Create resume, don't pay
- [ ] Note the resume ID
- [ ] Try: `/api/resume/{id}/download`
- [ ] **Should get 402 Payment Required**

**Test: Signed URL Expiry**
- [ ] Pay for and download a resume
- [ ] Copy the signed S3 URL from network tab
- [ ] Wait 6 minutes
- [ ] Try to access the URL again
- [ ] **Should get access denied**

**Expected Results:**
- ✅ Users can only access their own data
- ✅ Can't download without payment
- ✅ Signed URLs expire after 5 minutes

---

### 8. Multi-Language ✅

**Test: Language Switching**
- [ ] Add language param to URL: `/?locale=hi`
- [ ] Verify UI changes to Hindi
- [ ] Try: `/?locale=es` → Spanish
- [ ] Try: `/?locale=en` → English
- [ ] Create a resume in Hindi UI
- [ ] **Verify resume content stays in original language** (not auto-translated)

**Expected Results:**
- ✅ UI translates correctly
- ✅ All labels and buttons translated
- ✅ Resume content not auto-translated

---

### 9. Error Handling ✅

**Test: Invalid Input**
- [ ] Try to submit resume with invalid email: "notanemail"
- [ ] Verify error message appears
- [ ] Try invalid phone: "abc"
- [ ] Verify validation error

**Test: API Errors**
- [ ] Turn off internet
- [ ] Try to use AI Rewrite
- [ ] Verify user-friendly error message
- [ ] Turn internet back on

**Test: Database Errors**
- [ ] Stop PostgreSQL
- [ ] Try to save resume
- [ ] Verify error is caught and displayed

**Expected Results:**
- ✅ All errors handled gracefully
- ✅ User-friendly error messages
- ✅ No crashes or blank screens

---

### 10. Database Persistence ✅

**Test: Data Saves Correctly**
- [ ] Create complete resume
- [ ] Click save
- [ ] Refresh page
- [ ] Go to dashboard
- [ ] Verify resume appears in list
- [ ] Click to edit
- [ ] Verify all data loaded correctly

**Expected Results:**
- ✅ All data persists
- ✅ Resume appears in dashboard
- ✅ Edit loads all data

---

## Common Test Issues

### "AI Rewrite fails"
- Check ANTHROPIC_API_KEY in .env
- Verify API key is valid
- Check rate limiting (10/min)

### "PDF generation fails"
- Run: `npx playwright install chromium`
- Check server logs for errors

### "Payment webhook not received"
- Ensure Stripe CLI is running
- Check webhook secret in .env
- Restart dev server after adding secret

### "Database errors"
- Verify PostgreSQL is running
- Check DATABASE_URL is correct
- Run: `npx prisma db push`

---

## Automated Testing (Not Implemented)

For production, consider adding:

### Unit Tests (Jest/Vitest)
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

Test files to create:
- `src/lib/__tests__/utils.test.ts`
- `src/lib/__tests__/ai.test.ts`
- `src/components/__tests__/Button.test.tsx`

### Integration Tests
- API route testing with supertest
- Database operations with test database

### E2E Tests (Playwright)
```bash
npm install -D @playwright/test
```

Test files:
- `tests/e2e/auth.spec.ts`
- `tests/e2e/resume-flow.spec.ts`
- `tests/e2e/payment.spec.ts`

---

## Test Data

### Test Credit Cards

**Stripe:**
- Success: `4242 4242 4242 4242`
- Declined: `4000 0000 0000 0002`
- Requires auth: `4000 0027 6000 3184`

**Razorpay:**
- Success: `4111 1111 1111 1111`
- Any future expiry: `12/34`
- Any CVV: `123`

### Sample Resume Data

```json
{
  "profession": "Software / IT",
  "level": "Experienced",
  "personalInfo": {
    "fullName": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1-555-0123",
    "location": "New York, NY",
    "linkedin": "https://linkedin.com/in/janesmith",
    "github": "https://github.com/janesmith"
  },
  "summary": "Senior software engineer with 5 years experience...",
  "experiences": [{
    "jobTitle": "Senior Software Engineer",
    "company": "Tech Corp",
    "startDate": "Jan 2020",
    "currentlyWorking": true,
    "responsibilities": [
      "Reduced API latency by 80% from 500ms to 100ms",
      "Scaled system to handle 10,000+ concurrent users"
    ],
    "metrics": {
      "performanceImprovement": 80,
      "latencyBefore": 500,
      "latencyAfter": 100,
      "usersScale": "10000"
    }
  }]
}
```

---

## Performance Testing

### Load Testing (Optional)

Use tools like:
- Artillery
- k6
- Apache JMeter

Test scenarios:
- 100 concurrent resume creations
- 50 concurrent AI rewrites
- 20 concurrent PDF generations

---

## Checklist Summary

- [ ] Authentication works
- [ ] Resume creation flow complete
- [ ] AI rewrite functions correctly
- [ ] PDF generation with watermark
- [ ] Stripe payment flow end-to-end
- [ ] Razorpay payment flow (if testing India)
- [ ] Cover letter generation
- [ ] Security: ownership checks
- [ ] Multi-language switching
- [ ] Error handling graceful
- [ ] Data persists correctly

**Status**: All features manually testable. Automated tests recommended for production.
