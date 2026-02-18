import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      await request.json();

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Find payment by order ID
    const payment = await prisma.payment.findFirst({
      where: { providerId: razorpay_order_id },
    });

    if (!payment || payment.status !== 'pending') {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
    }

    // Update payment status
    await prisma.payment.update({
      where: { id: payment.id },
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

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Razorpay verification error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
