export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600">Terms of Service</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="prose prose-lg">
          <p className="text-gray-600 mb-8">Last updated: February 2026</p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using AI Resume Builder, you accept and agree to be bound by
            the terms and provision of this agreement.
          </p>

          <h2>2. Use License</h2>
          <p>
            We grant you a personal, non-transferable, non-exclusive license to use our
            service for creating resumes and cover letters for your personal use.
          </p>

          <h2>3. User Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account and for
            all activities that occur under your account.
          </p>

          <h2>4. Payment Terms</h2>
          <p>
            Payments are processed through Stripe or Razorpay. All sales are final. No
            refunds will be provided once a resume or cover letter has been downloaded.
          </p>

          <h2>5. AI-Generated Content</h2>
          <p>
            Our AI features provide suggestions to improve your resume content. You are
            solely responsible for reviewing and verifying all content before use. We do not
            guarantee the accuracy of AI-generated suggestions.
          </p>

          <h2>6. Prohibited Uses</h2>
          <p>You may not use our service to:</p>
          <ul>
            <li>Submit false or misleading information</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on intellectual property rights</li>
            <li>Attempt to gain unauthorized access to our systems</li>
          </ul>

          <h2>7. Intellectual Property</h2>
          <p>
            You retain all rights to the content you create. The templates and AI suggestions
            are provided as-is for your use.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            We are not liable for any indirect, incidental, special, consequential or
            punitive damages resulting from your use of the service.
          </p>

          <h2>9. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the
            service constitutes acceptance of modified terms.
          </p>

          <h2>10. Contact Information</h2>
          <p>
            For questions about these Terms of Service, please contact us at
            support@example.com.
          </p>
        </div>
      </main>
    </div>
  );
}
