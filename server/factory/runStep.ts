import { tokenMatches } from './auth.js';
import { EXPECTED_SELECTION } from './candidates.js';
import { buildPrompt } from './prompts.js';
import { goalMatchesExpected, OUTPUT_SCHEMAS, requestSchema, type GoalOutput, type LlmStep } from './schemas.js';

export const MAX_BODY_BYTES = 20 * 1024;
export const DEFAULT_MODEL = 'gpt-6.1-terra';
/** Server-side limit (the client gives up after 20 seconds) */
const LLM_TIMEOUT_MS = 25_000;

export type FactoryEnv = {
  OPENAI_API_KEY?: string;
  DEMO_LIVE_TOKEN?: string;
  OPENAI_MODEL?: string;
};

export type LlmCall = (args: {
  step: LlmStep;
  model: string;
  system: string;
  user: string;
  apiKey: string;
}) => Promise<unknown>;

export type FactoryResult = { status: number; body: Record<string, unknown> };

/** Call the OpenAI Responses API with structured output */
export const openaiCall: LlmCall = async ({ step, model, system, user, apiKey }) => {
  const [{ default: OpenAI }, { zodTextFormat }] = await Promise.all([import('openai'), import('openai/helpers/zod')]);
  const client = new OpenAI({ apiKey, timeout: LLM_TIMEOUT_MS, maxRetries: 0 });
  const res = await client.responses.parse({
    model,
    reasoning: { effort: 'low' },
    input: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    text: { format: zodTextFormat(OUTPUT_SCHEMAS[step], `factory_${step}`) },
  });
  return res.output_parsed;
};

/**
 * Handler for POST /api/factory-step, shared by the Vercel Function and the dev server.
 * The body is only { step, lang, previous }; regulation texts and prompts are assembled on the server.
 */
export async function handleFactoryRequest(input: {
  bodyText: string;
  token: string | null | undefined;
  env: FactoryEnv;
  call?: LlmCall;
}): Promise<FactoryResult> {
  const { bodyText, token, env } = input;
  if (Buffer.byteLength(bodyText, 'utf8') > MAX_BODY_BYTES) return { status: 413, body: { error: 'too_large' } };
  if (!tokenMatches(token, env.DEMO_LIVE_TOKEN)) return { status: 403, body: { error: 'forbidden', token: false } };

  let json: unknown;
  try {
    json = JSON.parse(bodyText);
  } catch {
    return { status: 400, body: { error: 'bad_json' } };
  }
  const parsed = requestSchema.safeParse(json);
  if (!parsed.success) return { status: 400, body: { error: 'bad_request' } };
  const req = parsed.data;

  const apiKey = env.OPENAI_API_KEY?.trim();
  const model = env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  if (req.step === 'ping') return { status: 200, body: { token: true, apiKey: Boolean(apiKey), model } };
  if (!apiKey) return { status: 503, body: { error: 'no_api_key' } };

  const prompt = buildPrompt(req);
  let raw: unknown;
  try {
    raw = await (input.call ?? openaiCall)({ step: req.step, model, apiKey, ...prompt });
  } catch {
    return { status: 502, body: { error: 'llm_error' } };
  }
  const out = OUTPUT_SCHEMAS[req.step].safeParse(raw);
  if (!out.success) return { status: 502, body: { error: 'schema' } };
  if (req.step === 'goal' && !goalMatchesExpected(out.data as GoalOutput, EXPECTED_SELECTION)) {
    return { status: 422, body: { error: 'goal_mismatch' } };
  }
  return { status: 200, body: { output: out.data, model } };
}
