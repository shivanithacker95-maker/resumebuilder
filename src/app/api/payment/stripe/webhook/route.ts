import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'No signature' }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const paymentId = session.client_reference_id;

      if (paymentId) {
        const payment = await prisma.payment.findUnique({
          where: { id: paymentId },
        });

        if (payment && payment.status === 'pending') {
          // Update payment status
          await prisma.payment.update({
            where: { id: paymentId },
            data: { status: 'succeeded' },
          });

          // Unlock resume or cover letter
          if (payment.resumeId) {
            await prisma.resume.update({
              where: { id: payment.resumeId },
              data: { isPaid: true },
            });
          }

          if (payment.coverLetterId) {
            await prisma.coverLetter.update({
              where: { id: payment.coverLetterId },
              data: { isPaid: true },
            });
          }
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
