import { supabaseConfig } from './config';
import { getSupabaseAccessToken } from './session';

type RpcParameters = Record<string, unknown>;

export class SupabaseRpcError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = 'SupabaseRpcError';
  }
}

export async function callSupabaseRpc<T>(
  functionName: string,
  parameters: RpcParameters = {},
  signal?: AbortSignal,
): Promise<T> {
  const accessToken = getSupabaseAccessToken();
  const response = await fetch(
    `${supabaseConfig.url}/rest/v1/rpc/${encodeURIComponent(functionName)}`,
    {
      method: 'POST',
      headers: {
        apikey: supabaseConfig.publishableKey,
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify(parameters),
      signal,
    },
  );

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string; code?: string }
      | null;
    throw new SupabaseRpcError(
      body?.message ?? `Supabase request failed (${response.status})`,
      response.status,
      body?.code,
    );
  }

  return (await response.json()) as T;
}
