import { describe, expect, it } from 'vitest';
import { BEATS } from '../../src/factory/script';
import { LLM_STEPS } from '../../src/factory/steps';
import { createInitialState, demoReducer, type Action, type DemoState } from '../../src/state/demo';

function run(state: DemoState, ...actions: Action[]): DemoState {
  return actions.reduce(demoReducer, state);
}

const toTicket: Action[] = [
  { type: 'SET_R', r: 3 },
  { type: 'REJECT' },
  { type: 'CHOOSE_REASON', reason: 'regulation' },
];

/** Build a state with steps 1-7 finished (awaitingApproval) */
function toApproval(): DemoState {
  let s = run(createInitialState('ja'), ...toTicket, { type: 'OPEN_FACTORY' });
  for (const step of LLM_STEPS) {
    s = run(
      s,
      { type: 'STEP_START', step, at: 0 },
      { type: 'STEP_DONE', step, output: {}, source: 'recorded', outputLang: 'ja' },
    );
  }
  for (let i = 0; i < BEATS.length; i++) s = run(s, { type: 'BEAT_START', beat: i, at: 0 }, { type: 'BEAT_END', beat: i });
  return s;
}

describe('state machine: design screen', () => {
  it('R5 -> R3 shows a warning', () => {
    const s = run(createInitialState(), { type: 'SET_R', r: 3 });
    expect(s.phase).toBe('warned');
    expect(s.r).toBe(3);
  });

  it('"Revert to R5" returns to editing with R5', () => {
    const s = run(createInitialState(), { type: 'SET_R', r: 3 }, { type: 'REVERT_R5' });
    expect(s).toMatchObject({ phase: 'editing', r: 5 });
  });

  it('Reject -> reasons -> "The regulation changed" issues the ticket', () => {
    const s = run(createInitialState(), ...toTicket);
    expect(s.phase).toBe('ticketIssued');
    expect(s.ticketIssued).toBe(true);
  });

  it.each(['interference', 'cae'] as const)('reason %s is only recorded and returns to editing (R stays 3)', (reason) => {
    let s = run(createInitialState(), { type: 'SET_R', r: 3 }, { type: 'REJECT' }, { type: 'CHOOSE_REASON', reason });
    expect(s.phase).toBe('reasonRecorded');
    expect(s.ticketIssued).toBe(false);
    s = run(s, { type: 'REASON_TOAST_DONE' });
    expect(s).toMatchObject({ phase: 'editing', r: 3 });
  });

  it('a free-text reason alone is recorded; blank text is ignored', () => {
    const asking = run(createInitialState(), { type: 'SET_R', r: 3 }, { type: 'REJECT' });
    expect(run(asking, { type: 'SUBMIT_FREE_REASON', text: '   ' })).toBe(asking);
    expect(run(asking, { type: 'SUBMIT_FREE_REASON', text: '客先指定' }).phase).toBe('reasonRecorded');
  });

  it('re-asking: after reasonRecorded, R5 -> R3 warns again', () => {
    const s = run(
      createInitialState(),
      { type: 'SET_R', r: 3 },
      { type: 'REJECT' },
      { type: 'CHOOSE_REASON', reason: 'cae' },
      { type: 'REASON_TOAST_DONE' },
      { type: 'SET_R', r: 5 },
      { type: 'SET_R', r: 3 },
    );
    expect(s.phase).toBe('warned');
  });

  it('invalid actions leave the state unchanged', () => {
    const init = createInitialState();
    const invalid: Action[] = [
      { type: 'REJECT' },
      { type: 'REVERT_R5' },
      { type: 'CHOOSE_REASON', reason: 'regulation' },
      { type: 'OPEN_FACTORY' },
      { type: 'APPROVE' },
      { type: 'BACK_TO_DESIGN' },
      { type: 'UPDATE_ANIMATION_DONE' },
      { type: 'CONSULT_DONE' },
      { type: 'STEP_START', step: 'research', at: 0 },
      { type: 'BEAT_START', beat: 0, at: 0 },
      { type: 'SELECT_STEP', step: 'qa' },
      { type: 'SET_R', r: 5 },
    ];
    for (const a of invalid) expect(demoReducer(init, a)).toBe(init);
    const warned = run(init, { type: 'SET_R', r: 3 });
    expect(demoReducer(warned, { type: 'SET_R', r: 5 })).toBe(warned);
    const ticket = run(init, ...toTicket);
    expect(demoReducer(ticket, { type: 'SET_R', r: 5 })).toBe(ticket);
  });
});

describe('state machine: factory through the re-run', () => {
  it('steps lead to approval, approval deploys, returning plays the update', () => {
    let s = toApproval();
    expect(s.phase).toBe('awaitingApproval');
    expect(s.steps.qa.status).toBe('success');
    expect(s.steps.approve.status).toBe('waiting');
    expect(s.patched).toBe(false);

    s = run(s, { type: 'APPROVE' });
    expect(s.phase).toBe('deployed');
    expect(s.patched).toBe(true);
    expect(s.steps.deploy.status).toBe('success');

    s = run(s, { type: 'BACK_TO_DESIGN' });
    expect(s).toMatchObject({ phase: 'applyingUpdate', r: 5 });
    s = run(s, { type: 'UPDATE_ANIMATION_DONE' });
    expect(s.phase).toBe('updated');

    s = run(s, { type: 'SET_R', r: 3 });
    expect(s.phase).toBe('consulting');
    s = run(s, { type: 'CONSULT_DONE' });
    expect(s.phase).toBe('newWarning');
  });

  it('QA fails once, goes back to implement, then passes', () => {
    let s = run(createInitialState(), ...toTicket, { type: 'OPEN_FACTORY' });
    s = run(s, { type: 'BEAT_START', beat: 0, at: 0 }, { type: 'BEAT_END', beat: 0 });
    s = run(s, { type: 'BEAT_START', beat: 1, at: 0 }, { type: 'BEAT_END', beat: 1 });
    expect(s.steps.qa.status).toBe('failed');
    s = run(s, { type: 'BEAT_START', beat: 2, at: 0 });
    expect(s.steps.implement).toMatchObject({ status: 'running', attempt: 2 });
    s = run(s, { type: 'BEAT_END', beat: 2 }, { type: 'BEAT_START', beat: 3, at: 0 }, { type: 'BEAT_END', beat: 3 });
    expect(s.steps.qa).toMatchObject({ status: 'success', attempt: 2 });
  });

  it('beats only advance in order', () => {
    const s = run(createInitialState(), ...toTicket, { type: 'OPEN_FACTORY' });
    expect(demoReducer(s, { type: 'BEAT_START', beat: 2, at: 0 })).toBe(s);
  });

  it('does not deploy before approval', () => {
    const s = toApproval();
    expect(s.steps.deploy.status).toBe('pending');
    expect(run(s, { type: 'BACK_TO_DESIGN' })).toBe(s);
  });

  it('language cannot change while the factory is running', () => {
    const s = run(createInitialState('ja'), ...toTicket, { type: 'OPEN_FACTORY' });
    expect(run(s, { type: 'SET_LANG', lang: 'en' }).lang).toBe('ja');
    expect(run(toApproval(), { type: 'SET_LANG', lang: 'en' }).lang).toBe('en');
  });

  it('reset returns to the initial editing state (keeps the language)', () => {
    const s = run(toApproval(), { type: 'SET_LANG', lang: 'en' }, { type: 'APPROVE' }, { type: 'RESET' });
    expect(s).toEqual(createInitialState('en'));
  });

  it('defaults to English', () => {
    expect(createInitialState().lang).toBe('en');
  });
});
