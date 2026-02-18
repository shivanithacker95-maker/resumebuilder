import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { generateResumePDF } from '@/lib/pdf';
import { uploadToS3 } from '@/lib/s3';
import { ResumeData } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const resume = await prisma.resume.findUnique({
      where: { id: params.id },
    });

    if (!resume || resume.userId !== user.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const resumeData: ResumeData = {
      profession: resume.profession as any,
      level: resume.level as any,
      template: resume.template as any,
      personalInfo: resume.personalInfo as any,
      summary: resume.summary || undefined,
      experiences: resume.experiences as any,
      education: resume.education as any,
      skills: resume.skills as any,
      projects: resume.projects as any,
      certifications: resume.certifications as any,
    };

    // Generate PDF with watermark if not paid
    const pdfBuffer = await generateResumePDF(
      resumeData,
      resume.template,
      !resume.isPaid
    );

    // Upload to S3
    const s3Key = `resumes/${user.id}/${resume.id}.pdf`;
    await uploadToS3(s3Key, pdfBuffer);

    // Update resume with S3 key
    await prisma.resume.update({
      where: { id: resume.id },
      data: { s3Key },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
