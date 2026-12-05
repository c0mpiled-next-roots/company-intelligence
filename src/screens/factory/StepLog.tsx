import { useEffect, useState } from 'react';
import { ticket128 } from '../../data/ticket';
import { BEATS } from '../../factory/script';
import { LLM_STEPS, STEP_LABEL, type StepId } from '../../factory/steps';
import { useT } from '../../i18n';
import type { DictKey } from '../../i18n/dict';
import { useDemo } from '../../state/context';
import type { StepState } from '../../state/demo';
import { StatusIcon } from './StatusIcon';

type Line = { text: string; cls?: string };

/** Output already typed out once is shown in full when the step is selected again */
const typed = new Set<string>();

function useNow(active: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, [active]);
  return now;
}

function useTypewriter(key: string, total: number, enabled: boolean, speed: number): number {
  const [count, setCount] = useState(() => (typed.has(key) || !enabled ? total : 0));
  useEffect(() => {
    if (!enabled || typed.has(key)) {
      setCount(total);
      return;
    }
    setCount(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= total) {
        typed.add(key);
        window.clearInterval(id);
      }
    }, Math.max(4, 45 * speed));
    return () => window.clearInterval(id);
  }, [key, total, enabled, speed]);
  return Math.min(count, total);
}

const FALLBACK_KEYS: Record<string, string> = {
  offline: 'offline',
  no_token: 'no token',
  forbidden: 'token mismatch (403)',
  no_api_key: 'no API key',
  timeout: 'timeout 20s',
  network: 'network error',
  schema: 'schema validation failed',
  goal_mismatch: 'goal selection mismatch',
  budget: 'over 60s budget',
  llm_error: 'API error',
};

function jsonLines(output: unknown): Line[] {
  return JSON.stringify(output, null, 2)
    .split('\n')
    .map((text) => ({ text, cls: /^\s*"[^"]+":/.test(text) ? 'j-key' : undefined }));
}

function llmLines(step: StepId, s: StepState, lang: string): Line[] {
  const head: Line[] = [{ text: `$ curl -X POST /api/factory-step -d '{"step":"${step}","lang":"${s.outputLang ?? lang}"}'`, cls: 'cmd' }];
  if (s.status === 'running') return [...head, { text: '… waiting for model', cls: 'dim' }];
  if (!s.output) return head;
  const src =
    s.source === 'live'
      ? { text: '◂ 200 OK · LIVE · structured output (zod)', cls: 'ok' }
      : { text: `◂ RECORDED · ${FALLBACK_KEYS[s.fallback ?? ''] ?? s.fallback ?? 'recorded'}`, cls: 'warn' };
  return [...head, src, ...jsonLines(s.output)];
}

export function StepLog({ step }: { step: StepId }) {
  const { state, speed } = useDemo();
  const { t, l, lang } = useT();
  const s = state.steps[step];
  const isLlm = (LLM_STEPS as readonly StepId[]).includes(step);
  const scripted = BEATS.map((b, i) => ({ b, i })).filter((x) => x.b.step === step);
  const running = s.status === 'running';
  const now = useNow(running && !isLlm);

  let lines: Line[] = [];
  let typeKey = `${step}`;
  if (isLlm) {
    lines = llmLines(step, s, lang);
    typeKey = `${step}:${s.source}:${s.outputLang}`;
  } else if (scripted.length) {
    for (const { b, i } of scripted) {
      const active = i === state.beat && running;
      if (i >= state.beat && !active) continue;
      if (scripted.length > 1) lines.push({ text: `── ${t('factory.attempt', { n: b.attempt })} ──`, cls: 'dim' });
      let shown = b.lines.length;
      if (active && s.startedAt) {
        const frac = (now - s.startedAt) / (b.durationMs * speed);
        shown = Math.min(b.lines.length, Math.floor(frac * b.lines.length) + 1);
      }
      for (const line of b.lines.slice(0, shown)) {
        const text = l(line);
        lines.push({ text, cls: text.startsWith('✗') ? 'err' : text.startsWith('✓') ? 'ok' : text.startsWith('↩') ? 'warn' : text.startsWith('$') ? 'cmd' : undefined });
      }
    }
  } else if (step === 'approve') {
    lines = [
      { text: `${t('approve.approver')}: ${l(ticket128.approver)}`, cls: 'cmd' },
      s.status === 'success' ? { text: '✓ approved', cls: 'ok' } : { text: s.status === 'waiting' ? '❚❚ waiting for approval' : '…', cls: 'dim' },
    ];
  } else if (step === 'deploy' && s.status === 'success') {
    lines = [
      { text: '$ deploy --ticket 128', cls: 'cmd' },
      { text: `✓ ${t('chip.brain')} / ${t('chip.agent')} / ${t('chip.route')}`, cls: 'ok' },
      { text: `✓ ${t('deploy.done')}`, cls: 'ok' },
    ];
  }

  const animate = isLlm && s.status === 'success';
  const shown = useTypewriter(typeKey, lines.length, animate, speed);
  const visible = animate ? lines.slice(0, Math.max(2, shown)) : lines;
  const stepKey = STEP_LABEL[step] as DictKey;

  return (
    <div className="step-log" data-testid="step-log">
      <div className="log-head">
        <StatusIcon status={s.status} />
        <span className="log-title">{t(stepKey)}</span>
        <span className="log-status">{t(`status.${s.status}`)}</span>
        {isLlm && s.source && (
          <span className={`src-badge src-${s.source}`} data-testid="log-source">
            {s.source === 'live' ? 'LIVE' : 'RECORDED'}
          </span>
        )}
        {!isLlm && scripted.length > 0 && <span className="log-note">{t('factory.scriptNote')}</span>}
      </div>
      <pre className="log-body">
        {visible.length === 0 ? (
          <span className="dim">{t('factory.logEmpty')}</span>
        ) : (
          visible.map((line, i) => (
            <div key={i} className={`log-line ${line.cls ?? ''}`}>
              <span className="ln">{i + 1}</span>
              <span>{line.text}</span>
            </div>
          ))
        )}
        {(running || (animate && shown < lines.length)) && <span className="caret" />}
      </pre>
    </div>
  );
}
