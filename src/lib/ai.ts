import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

interface RewriteResult {
  rewrittenText: string;
  missingMetricsQuestions?: string[];
}

export async function rewriteBulletPoint(
  bulletPoint: string,
  profession: string,
  level: string,
  hasMetrics: boolean
): Promise<RewriteResult> {
  const systemPrompt = `You are an expert resume writer specializing in ${profession} resumes for ${level} professionals.

Your task is to improve resume bullet points following these rules:
1. NEVER fabricate numbers or metrics
2. If the bullet point lacks specific metrics and the role is experienced software/IT, identify what metrics are missing and return placeholder questions
3. Use action verbs and impact-first phrasing
4. Keep it concise (1-2 lines max)
5. Bold numeric metrics automatically by wrapping them in **

${
  profession === 'Software / IT' && level === 'Experienced'
    ? `For experienced software engineers, emphasize:
- Performance improvements (%)
- Scale (users, requests/sec)
- Latency reductions (ms)
- Error rate improvements
- Cost savings
- System reliability (uptime %)

If metrics are missing, return them as questions.`
    : ''
}`;

  const userPrompt = `Rewrite this bullet point: "${bulletPoint}"

Return a JSON object with:
{
  "rewrittenText": "improved bullet point with **bold** numbers",
  "missingMetricsQuestions": ["What was the performance improvement?", ...] // Only if metrics are missing and role is experienced software
}`;

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: `${systemPrompt}\n\n${userPrompt}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      // Extract JSON from response
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const result = JSON.parse(jsonMatch[0]);
        return result;
      }
    }

    return {
      rewrittenText: bulletPoint,
    };
  } catch (error) {
    console.error('AI rewrite error:', error);
    return {
      rewrittenText: bulletPoint,
    };
  }
}

export async function generateCoverLetter(
  profession: string,
  level: string,
  jobTitle: string,
  company: string,
  jobDescription: string,
  tone: string,
  userExperience: string
): Promise<{ content: string; keywords: string[] }> {
  const systemPrompt = `You are an expert cover letter writer. Create a compelling, personalized cover letter that:
1. Is 200-350 words
2. Matches the specified tone: ${tone}
3. Highlights relevant experience
4. Shows enthusiasm for the specific role and company
5. Includes keywords from the job description naturally
6. Follows professional formatting

Do NOT fabricate experience or make false claims.`;

  const userPrompt = `Create a cover letter for:
- Profession: ${profession}
- Level: ${level}
- Job Title: ${jobTitle}
- Company: ${company}
- Job Description: ${jobDescription}
- User Background: ${userExperience}

Return JSON with:
{
  "content": "cover letter text",
  "keywords": ["keyword1", "keyword2", ...]
}`;

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: `${systemPrompt}\n\n${userPrompt}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const result = JSON.parse(jsonMatch[0]);
        return result;
      }
    }

    return {
      content: 'Unable to generate cover letter. Please try again.',
      keywords: [],
    };
  } catch (error) {
    console.error('Cover letter generation error:', error);
    throw new Error('Failed to generate cover letter');
  }
}
