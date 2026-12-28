import { NextRequest, NextResponse } from 'next/server';
import {
  extractFieldErrors,
  generateReferenceId,
  isHoneypotTriggered,
  partnerEnquirySchema,
} from '@/lib/validation';
import {
  checkRateLimit,
  dispatchSubmission,
  getClientKey,
} from '@/lib/enquiry-delivery';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(getClientKey(req, 'partners'))) {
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

  const parsed = partnerEnquirySchema.safeParse(body);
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

  const referenceId = generateReferenceId('EA-PTR');
  const { httpStatus, body: responseBody } = await dispatchSubmission({
    referenceId,
    subject: `Partnership enquiry from ${parsed.data.agencyName}`,
    replyTo: parsed.data.email,
    category: 'partner',
    payload: {
      agencyName: parsed.data.agencyName,
      contactName: parsed.data.contactName,
      email: parsed.data.email,
      websiteUrl: parsed.data.websiteUrl,
      disciplines: parsed.data.disciplines,
      engagementModel: parsed.data.engagementModel,
      brief: parsed.data.brief,
    },
  });

  return NextResponse.json(responseBody, { status: httpStatus });
}
