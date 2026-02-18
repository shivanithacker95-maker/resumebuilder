import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { rewriteBulletPoint } from '@/lib/ai';
import { rateLimit } from '@/lib/rate-limit';
import { z } from 'zod';

const rewriteSchema = z.object({
  bulletPoint: z.string().min(1),
  profession: z.string(),
  level: z.string(),
  hasMetrics: z.boolean(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Rate limiting: 10 requests per minute
    const rateLimitResult = rateLimit(session.user.email, 10, 60000);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validatedData = rewriteSchema.parse(body);

    const result = await rewriteBulletPoint(
      validatedData.bulletPoint,
      validatedData.profession,
      validatedData.level,
      validatedData.hasMetrics
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('AI rewrite error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
