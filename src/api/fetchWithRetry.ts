export const MAX_FETCH_RETRIES = 2;
export const RETRY_BASE_DELAY_MS = 250;

export function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status < 600);
}

export function delayWithAbort(
  ms: number,
  signal?: AbortSignal
): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(new DOMException('Aborted', 'AbortError'));
  }

  return new Promise((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchWithRetry(
  url: string,
  signal?: AbortSignal,
  retries = MAX_FETCH_RETRIES
): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    const response = await fetch(url, { signal });
    if (
      response.ok ||
      !isRetryableStatus(response.status) ||
      attempt >= retries
    ) {
      return response;
    }

    await delayWithAbort(RETRY_BASE_DELAY_MS * 2 ** attempt, signal);
  }
}
