import type { FormApiStatus } from './types';

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();

export function checkRateLimit(
  key: string,
  limit = 12,
  windowMs = 10 * 60 * 1000
): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function getClientKey(request: Request, scope: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : 'local';
  return `${scope}:${ip}`;
}

export interface DispatchOptions {
  referenceId: string;
  subject: string;
  replyTo?: string;
  category: string;
  payload: Record<string, unknown>;
}

export async function dispatchSubmission(
  options: DispatchOptions
): Promise<{ httpStatus: number; body: FormApiStatus }> {
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const fromEmail = (process.env.ENQUIRY_FROM_EMAIL || '').trim();
  const toEmail = (process.env.ENQUIRY_TO_EMAIL || '').trim();
  const webhookUrl = (process.env.ENQUIRY_WEBHOOK_URL || '').trim();
  const webhookSecret = (process.env.ENQUIRY_WEBHOOK_SECRET || '').trim();

  const hasResend = Boolean(resendKey && fromEmail && toEmail);
  const hasWebhook = Boolean(webhookUrl);

  if (!hasResend && !hasWebhook) {
    return {
      httpStatus: 503,
      body: {
        status: 'unconfigured',
        code: 'INTEGRATION_NOT_CONFIGURED',
        referenceId: options.referenceId,
        message:
          'Your submission passed all validation checks, however outbound email and storage credentials are not yet configured in this environment. No message has been transmitted.',
        requiredEnv: [
          'RESEND_API_KEY',
          'ENQUIRY_FROM_EMAIL',
          'ENQUIRY_TO_EMAIL',
          'ENQUIRY_WEBHOOK_URL',
        ],
      },
    };
  }

  const deliveredChannels: string[] = [];
  const summaryLines = Object.entries(options.payload)
    .filter(([, v]) => v !== undefined && v !== '' && v !== null)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`);

  if (hasResend) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(options.replyTo ? { reply_to: options.replyTo } : {}),
          subject: `[${options.referenceId}] ${options.subject}`,
          text: `${options.subject}\nReference: ${options.referenceId}\n\n${summaryLines.join('\n')}`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (emailRes.ok) {
        deliveredChannels.push('email');
      }
    } catch {
      // Handled below if no channel succeeded
    }
  }

  if (hasWebhook) {
    try {
      const parsedWebhook = new URL(webhookUrl);
      if (
        parsedWebhook.protocol === 'https:' ||
        parsedWebhook.protocol === 'http:'
      ) {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (webhookSecret) {
          headers['X-Emerald-Arc-Signature'] = webhookSecret;
        }
        const hookRes = await fetch(parsedWebhook.toString(), {
          method: 'POST',
          headers,
          body: JSON.stringify({
            referenceId: options.referenceId,
            category: options.category,
            receivedAt: new Date().toISOString(),
            data: options.payload,
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (hookRes.ok) {
          deliveredChannels.push('webhook');
        }
      }
    } catch {
      // Handled below if no channel succeeded
    }
  }

  if (deliveredChannels.length === 0) {
    return {
      httpStatus: 502,
      body: {
        status: 'error',
        message:
          'We validated your details, but could not reach the configured notification service. Please try again shortly or reach out by email directly.',
      },
    };
  }

  return {
    httpStatus: 200,
    body: {
      status: 'delivered',
      referenceId: options.referenceId,
      message: 'Your enquiry has been delivered to Emerald Arc Creative.',
    },
  };
}
