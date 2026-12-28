import { NextRequest, NextResponse } from 'next/server';
import {
  extractFieldErrors,
  generateReferenceId,
  isHoneypotTriggered,
  projectEnquirySchema,
} from '@/lib/validation';
import {
  checkRateLimit,
  dispatchSubmission,
  getClientKey,
} from '@/lib/enquiry-delivery';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(getClientKey(req, 'enquiries'))) {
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

  const parsed = projectEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Please review the highlighted fields before submitting.',
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId('EA-PRJ');
  const { httpStatus, body: responseBody } = await dispatchSubmission({
    referenceId,
    subject: `Project brief from ${parsed.data.companyName}`,
    replyTo: parsed.data.email,
    category: 'project-enquiry',
    payload: {
      services: parsed.data.services,
      projectGoal: parsed.data.projectGoal,
      companyName: parsed.data.companyName,
      sector: parsed.data.sector,
      websiteUrl: parsed.data.websiteUrl,
      companySummary: parsed.data.companySummary,
      budget: parsed.data.budget,
      timeline: parsed.data.timeline,
      notes: parsed.data.notes,
      fullName: parsed.data.fullName,
      role: parsed.data.role,
      email: parsed.data.email,
      phone: parsed.data.phone,
    },
  });

  return NextResponse.json(responseBody, { status: httpStatus });
}
