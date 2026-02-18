import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { generateCoverLetter } from '@/lib/ai';
import { rateLimit } from '@/lib/rate-limit';
import { z } from 'zod';

const coverLetterSchema = z.object({
  profession: z.string(),
  level: z.string(),
  jobTitle: z.string().min(1),
  company: z.string().min(1),
  jobDescription: z.string().min(10),
  tone: z.string(),
  userExperience: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Rate limiting: 5 cover letters per hour
    const rateLimitResult = rateLimit(
      `coverletter:${session.user.email}`,
      5,
      3600000
    );
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validatedData = coverLetterSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { content, keywords } = await generateCoverLetter(
      validatedData.profession,
      validatedData.level,
      validatedData.jobTitle,
      validatedData.company,
      validatedData.jobDescription,
      validatedData.tone,
      validatedData.userExperience
    );

    const coverLetter = await prisma.coverLetter.create({
      data: {
        userId: user.id,
        profession: validatedData.profession,
        level: validatedData.level,
        jobTitle: validatedData.jobTitle,
        company: validatedData.company,
        jobDescription: validatedData.jobDescription,
        tone: validatedData.tone,
        content,
        keywords,
      },
    });

    return NextResponse.json({ coverLetterId: coverLetter.id, content, keywords });
  } catch (error) {
    console.error('Cover letter generation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const coverLetters = await prisma.coverLetter.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ coverLetters });
  } catch (error) {
    console.error('Cover letter fetch error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
