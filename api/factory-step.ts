import { handleFactoryRequest, MAX_BODY_BYTES } from '../server/factory/runStep.js';

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
}

export async function POST(request: Request): Promise<Response> {
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > MAX_BODY_BYTES) return json(413, { error: 'too_large' });
  const bodyText = await request.text();
  const result = await handleFactoryRequest({
    bodyText,
    token: request.headers.get('x-demo-token'),
    env: {
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
      DEMO_LIVE_TOKEN: process.env.DEMO_LIVE_TOKEN,
      OPENAI_MODEL: process.env.OPENAI_MODEL,
    },
  });
  return json(result.status, result.body);
}

export async function GET(): Promise<Response> {
  return json(405, { error: 'method_not_allowed' });
}
