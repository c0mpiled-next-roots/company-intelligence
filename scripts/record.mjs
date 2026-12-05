// Run factory steps 1-4 against the real LLM in ja and en, and write drafts of the recorded outputs to recorded-draft/.
// Usage: put OPENAI_API_KEY and DEMO_LIVE_TOKEN in .env (or the environment), then `npm run record`.
// Review and tidy the drafts, then move them to src/data/recorded/ (npm test checks the schemas and the step 3 selection).
import { mkdir, writeFile } from 'node:fs/promises';
import { createServer, loadEnv } from 'vite';

const env = { ...loadEnv('development', process.cwd(), ''), ...process.env };
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
try {
  const { handleFactoryRequest } = await server.ssrLoadModule('/server/factory/runStep.ts');
  const files = { research: 'step1', diff: 'step2', goal: 'step3', planBrain: 'step4a', planAgent: 'step4b', planRoute: 'step4c' };
  const previousOf = { research: null, diff: 'research', goal: 'diff', planBrain: 'goal', planAgent: 'goal', planRoute: 'goal' };
  const out = Object.fromEntries(Object.keys(files).map((k) => [k, {}]));
  for (const lang of ['ja', 'en']) {
    for (const step of Object.keys(files)) {
      const prev = previousOf[step];
      const started = Date.now();
      const res = await handleFactoryRequest({
        bodyText: JSON.stringify({ step, lang, previous: prev ? out[prev][lang] : null }),
        token: env.DEMO_LIVE_TOKEN,
        env: { OPENAI_API_KEY: env.OPENAI_API_KEY, DEMO_LIVE_TOKEN: env.DEMO_LIVE_TOKEN, OPENAI_MODEL: env.OPENAI_MODEL },
      });
      console.log(`${lang} ${step}: ${res.status} (${((Date.now() - started) / 1000).toFixed(1)}s)`);
      if (res.status !== 200) throw new Error(`${step} failed: ${JSON.stringify(res.body)}`);
      out[step][lang] = res.body.output;
    }
  }
  await mkdir('recorded-draft', { recursive: true });
  for (const [step, name] of Object.entries(files)) {
    await writeFile(`recorded-draft/${name}.json`, JSON.stringify(out[step], null, 2) + '\n');
  }
  console.log('Wrote drafts to recorded-draft/');
} finally {
  await server.close();
}
