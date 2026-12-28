/**
 * Sanity CMS Integration Boundary
 *
 * When SANITY_PROJECT_ID and SANITY_DATASET are configured in server environment
 * variables, this module performs authenticated server-side GROQ fetches.
 * When unconfigured, it cleanly returns `null` so pages read structured local
 * repository content without pretending a CMS backend is connected.
 */

export interface SanityConfigStatus {
  configured: boolean;
  dataset: string;
  apiVersion: string;
}

export function getSanityStatus(): SanityConfigStatus {
  const projectId = (process.env.SANITY_PROJECT_ID || '').trim();
  const dataset = (process.env.SANITY_DATASET || 'production').trim();
  const apiVersion = (process.env.SANITY_API_VERSION || '2025-01-01').trim();
  return {
    configured: projectId.length > 0,
    dataset,
    apiVersion,
  };
}

export async function fetchSanityOrFallback<T>(
  query: string,
  fallback: T
): Promise<{ source: 'sanity' | 'local'; data: T }> {
  const projectId = (process.env.SANITY_PROJECT_ID || '').trim();
  const dataset = (process.env.SANITY_DATASET || 'production').trim();
  const apiVersion = (process.env.SANITY_API_VERSION || '2025-01-01').trim();
  const token = (process.env.SANITY_READ_TOKEN || '').trim();

  if (!projectId) {
    return { source: 'local', data: fallback };
  }

  try {
    const url = new URL(
      `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${encodeURIComponent(dataset)}`
    );
    url.searchParams.set('query', query);

    const headers: Record<string, string> = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(url.toString(), {
      headers,
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return { source: 'local', data: fallback };
    }

    const json = (await res.json()) as { result?: T };
    if (json?.result) {
      return { source: 'sanity', data: json.result };
    }
    return { source: 'local', data: fallback };
  } catch {
    return { source: 'local', data: fallback };
  }
}
