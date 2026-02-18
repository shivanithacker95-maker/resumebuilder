import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { resumeId, coverLetterId } = await request.json();

    if (!resumeId && !coverLetterId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Verify ownership
    if (resumeId) {
      const resume = await prisma.resume.findUnique({
        where: { id: resumeId },
      });
      if (!resume || resume.userId !== user.id || resume.isPaid) {
        return NextResponse.json({ error: 'Invalid resume' }, { status: 400 });
      }
    }

    if (coverLetterId) {
      const coverLetter = await prisma.coverLetter.findUnique({
        where: { id: coverLetterId },
      });
      if (!coverLetter || coverLetter.userId !== user.id || coverLetter.isPaid) {
        return NextResponse.json({ error: 'Invalid cover letter' }, { status: 400 });
      }
    }

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        userId: user.id,
        resumeId: resumeId || null,
        coverLetterId: coverLetterId || null,
        provider: 'stripe',
        providerId: 'pending',
        amount: parseFloat(process.env.RESUME_PRICE_USD || '9.99'),
        currency: 'USD',
        status: 'pending',
      },
    });

    // Create Stripe checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: resumeId ? 'Resume Download' : 'Cover Letter Download',
              description: 'One-time payment for PDF download',
            },
            unit_amount: Math.round(parseFloat(process.env.RESUME_PRICE_USD || '9.99') * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancelled`,
      client_reference_id: payment.id,
      customer_email: user.email || undefined,
    });

    // Update payment with Stripe session ID
    await prisma.payment.update({
      where: { id: payment.id },
      data: { providerId: checkoutSession.id },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
