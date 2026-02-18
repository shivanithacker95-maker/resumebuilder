import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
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
        provider: 'razorpay',
        providerId: 'pending',
        amount: parseFloat(process.env.RESUME_PRICE_INR || '499'),
        currency: 'INR',
        status: 'pending',
      },
    });

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: Math.round(parseFloat(process.env.RESUME_PRICE_INR || '499') * 100),
      currency: 'INR',
      receipt: payment.id,
      notes: {
        paymentId: payment.id,
        resumeId: resumeId || '',
        coverLetterId: coverLetterId || '',
      },
    });

    // Update payment with Razorpay order ID
    await prisma.payment.update({
      where: { id: payment.id },
      data: { providerId: order.id },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
