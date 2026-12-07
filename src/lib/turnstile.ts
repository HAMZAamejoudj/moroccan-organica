export interface TurnstileVerifyResult {
  success: boolean;
  error?: string;
}

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Verifies a Cloudflare Turnstile token server-side.
 * Fails closed in production if TURNSTILE_SECRET_KEY is missing.
 */
export async function verifyTurnstileToken(
  token: string | undefined | null,
  remoteIp?: string | null
): Promise<TurnstileVerifyResult> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    if (process.env.NODE_ENV === 'production') {
      console.error('TURNSTILE_SECRET_KEY is not configured in production.');
      return {
        success: false,
        error: 'Security verification is not configured. Please contact support.',
      };
    }
    console.warn('TURNSTILE_SECRET_KEY is not set; skipping Turnstile verification in development.');
    return { success: true };
  }

  if (!token || typeof token !== 'string' || !token.trim()) {
    return {
      success: false,
      error: 'Please complete the security verification before submitting.',
    };
  }

  try {
    const params = new URLSearchParams({
      secret: secretKey,
      response: token.trim(),
    });
    if (remoteIp) {
      params.set('remoteip', remoteIp);
    }

    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!res.ok) {
      console.error('Turnstile siteverify HTTP error:', res.status);
      return {
        success: false,
        error: 'Security verification service unavailable. Please try again.',
      };
    }

    const data = (await res.json()) as {
      success: boolean;
      'error-codes'?: string[];
    };

    if (!data.success) {
      console.warn('Turnstile verification failed:', data['error-codes']);
      return {
        success: false,
        error: 'Security verification failed. Please refresh and try again.',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return {
      success: false,
      error: 'Unable to verify security check. Please try again.',
    };
  }
}
