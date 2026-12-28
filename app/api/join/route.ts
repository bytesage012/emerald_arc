import { NextRequest, NextResponse } from 'next/server';
import {
  extractFieldErrors,
  freelancerApplicationSchema,
  generateReferenceId,
  isHoneypotTriggered,
} from '@/lib/validation';
import {
  checkRateLimit,
  dispatchSubmission,
  getClientKey,
} from '@/lib/enquiry-delivery';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(getClientKey(req, 'join'))) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Too many requests. Please wait a few minutes and try again.',
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  if (body && typeof body === 'object' && isHoneypotTriggered((body as Record<string, unknown>).website)) {
    return NextResponse.json(
      { status: 'error', message: 'Unable to accept this submission.' },
      { status: 400 }
    );
  }

  const parsed = freelancerApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Please correct the highlighted fields and try again.',
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId('EA-TAL');
  const { httpStatus, body: responseBody } = await dispatchSubmission({
    referenceId,
    subject: `Freelancer profile: ${parsed.data.fullName} (${parsed.data.discipline})`,
    replyTo: parsed.data.email,
    category: 'freelancer',
    payload: {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      discipline: parsed.data.discipline,
      location: parsed.data.location,
      portfolioUrl: parsed.data.portfolioUrl,
      availability: parsed.data.availability,
      introduction: parsed.data.introduction,
    },
  });

  return NextResponse.json(responseBody, { status: httpStatus });
}
