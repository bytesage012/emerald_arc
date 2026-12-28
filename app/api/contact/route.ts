import { NextRequest, NextResponse } from 'next/server';
import {
  contactFormSchema,
  extractFieldErrors,
  generateReferenceId,
  isHoneypotTriggered,
} from '@/lib/validation';
import {
  checkRateLimit,
  dispatchSubmission,
  getClientKey,
} from '@/lib/enquiry-delivery';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(getClientKey(req, 'contact'))) {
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

  const parsed = contactFormSchema.safeParse(body);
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

  const referenceId = generateReferenceId('EA-MSG');
  const { httpStatus, body: responseBody } = await dispatchSubmission({
    referenceId,
    subject: `Contact message from ${parsed.data.name}`,
    replyTo: parsed.data.email,
    category: 'contact',
    payload: {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company,
      message: parsed.data.message,
    },
  });

  return NextResponse.json(responseBody, { status: httpStatus });
}
