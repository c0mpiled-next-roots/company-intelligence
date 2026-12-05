import { defineConfig } from 'vitest/config';
import { loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const SERVER_ENV_KEYS = ['OPENAI_API_KEY', 'DEMO_LIVE_TOKEN', 'OPENAI_MODEL'] as const;
const MAX_BODY_BYTES = 20 * 1024;

/**
 * In development only, route /api/factory-step to server/factory/runStep.ts.
 * Vite does not pass .env to server-side code, so load it here into process.env.
 */
function factoryApi(): Plugin {
  return {
    name: 'factory-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const key of SERVER_ENV_KEYS) {
        if (process.env[key] === undefined && env[key] !== undefined) process.env[key] = env[key];
      }
      server.middlewares.use('/api/factory-step', async (req, res) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader('content-type', 'application/json');
          res.setHeader('cache-control', 'no-store');
          res.end(JSON.stringify(body));
        };
        if (req.method !== 'POST') return send(405, { error: 'method_not_allowed' });
        const chunks: Buffer[] = [];
        let size = 0;
        for await (const chunk of req) {
          size += (chunk as Buffer).length;
          if (size > MAX_BODY_BYTES) return send(413, { error: 'too_large' });
          chunks.push(chunk as Buffer);
        }
        try {
          const mod = (await server.ssrLoadModule('/server/factory/runStep.ts')) as typeof import('./server/factory/runStep');
          const token = req.headers['x-demo-token'];
          const result = await mod.handleFactoryRequest({
            bodyText: Buffer.concat(chunks).toString('utf8'),
            token: Array.isArray(token) ? token[0] : token,
            env: {
              OPENAI_API_KEY: process.env.OPENAI_API_KEY,
              DEMO_LIVE_TOKEN: process.env.DEMO_LIVE_TOKEN,
              OPENAI_MODEL: process.env.OPENAI_MODEL,
            },
          });
          send(result.status, result.body);
        } catch (e) {
          server.config.logger.error(String(e));
          send(500, { error: 'server_error' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), factoryApi()],
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
