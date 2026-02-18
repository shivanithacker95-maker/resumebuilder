import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const resumeSchema = z.object({
  profession: z.string(),
  level: z.string(),
  template: z.string(),
  personalInfo: z.object({
    fullName: z.string().min(1),
    email: z.string().email(),
    phone: z.string(),
    location: z.string(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    portfolio: z.string().optional(),
  }),
  summary: z.string().optional(),
  experiences: z.array(z.any()),
  education: z.array(z.any()),
  skills: z.array(z.string()),
  projects: z.array(z.any()),
  certifications: z.array(z.any()),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = resumeSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const resume = await prisma.resume.create({
      data: {
        userId: user.id,
        profession: validatedData.profession,
        level: validatedData.level,
        template: validatedData.template,
        personalInfo: validatedData.personalInfo,
        summary: validatedData.summary,
        experiences: validatedData.experiences,
        education: validatedData.education,
        skills: validatedData.skills,
        projects: validatedData.projects,
        certifications: validatedData.certifications,
      },
    });

    return NextResponse.json({ resumeId: resume.id });
  } catch (error) {
    console.error('Resume creation error:', error);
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

    const resumes = await prisma.resume.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ resumes });
  } catch (error) {
    console.error('Resume fetch error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
