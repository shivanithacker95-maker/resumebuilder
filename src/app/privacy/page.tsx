export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600">Privacy Policy</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="prose prose-lg">
          <p className="text-gray-600 mb-8">Last updated: February 2026</p>

          <h2>1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when you create an account,
            build a resume, or use our services. This includes:
          </p>
          <ul>
            <li>Name and email address (from Google OAuth)</li>
            <li>Resume and cover letter content you create</li>
            <li>Payment information (processed securely by Stripe or Razorpay)</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, maintain, and improve our services</li>
            <li>Process your payments</li>
            <li>Generate AI-powered content suggestions</li>
            <li>Send you technical notices and updates</li>
          </ul>

          <h2>3. Data Storage and Security</h2>
          <p>
            Your data is stored securely using industry-standard encryption. PDF files are
            stored in private S3/R2 buckets with signed URLs that expire after 5 minutes.
          </p>

          <h2>4. AI Processing</h2>
          <p>
            We use Anthropic's Claude AI to provide resume improvement suggestions. Your
            content may be sent to Anthropic's API for processing. We do not use your data
            to train AI models.
          </p>

          <h2>5. Third-Party Services</h2>
          <p>We use the following third-party services:</p>
          <ul>
            <li>Google OAuth for authentication</li>
            <li>Stripe and Razorpay for payment processing</li>
            <li>Anthropic Claude API for AI features</li>
            <li>AWS S3 or Cloudflare R2 for file storage</li>
          </ul>

          <h2>6. GDPR Compliance</h2>
          <p>
            If you are located in the European Economic Area, you have certain rights under
            GDPR, including:
          </p>
          <ul>
            <li>Right to access your personal data</li>
            <li>Right to rectification</li>
            <li>Right to erasure</li>
            <li>Right to data portability</li>
          </ul>

          <h2>7. Data Deletion</h2>
          <p>
            You can delete your account and all associated data at any time from your
            dashboard. This action is permanent and cannot be undone.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at
            privacy@example.com.
          </p>
        </div>
      </main>
    </div>
  );
}
