import type { StepStatus } from '../../factory/steps';

export function StatusIcon({ status }: { status: StepStatus }) {
  if (status === 'running') return <span className="st-icon st-running" aria-hidden />;
  const glyph = { pending: '○', success: '✓', failed: '✕', waiting: '❚❚' }[status];
  return (
    <span className={`st-icon st-${status}`} aria-hidden>
      {glyph}
    </span>
  );
}
