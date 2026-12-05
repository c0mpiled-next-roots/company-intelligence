import { expect, test, type Page } from '@playwright/test';

/** Runs with ?offline=1 so results are deterministic. fast=1 shortens animation waits */
const START = '/?offline=1&fast=1&reset=1';

const TEXT = {
  ja: {
    recorded: 'RECORDED',
    oldWarning: 'R3は過去に割れ不具合あり(FLG-2019-10)。R5に戻すことを推奨',
    question: 'Rejectした理由はこれですか？',
    ticketType: '新規法規対応',
    ticketGoal: '同じ操作(R5 → R3)をしたときに、新しい法規を踏まえた警告に変わること',
    qaFail: 'R3 操作で新法規の警告が出ない',
    approver: '設計部長',
    deployed: '✓ #128 Deploy済み',
    newWarning: 'R3は割れ実績あり。ただし新法規でR3が必要 → 板厚10mm維持＋リブ追加で強度を確保',
    source: '法規認証Agentと構造設計Agentの協議結果',
    demoNote: 'UN-R100 の改定内容はデモ用の想定です',
  },
  en: {
    recorded: 'RECORDED',
    oldWarning: 'R3 has a past cracking defect (FLG-2019-10). Reverting to R5 is recommended',
    question: 'Is this why you rejected it?',
    ticketType: 'New regulation',
    ticketGoal: 'The same edit (R5 → R3) produces a warning that reflects the new regulation',
    qaFail: 'no new-regulation warning on R3 edit',
    approver: 'Head of Design',
    deployed: '✓ #128 deployed',
    newWarning: 'keep 10 mm thickness and add a rib to secure strength',
    source: 'Consensus of the Regulatory Agent and the Structural Agent',
    demoNote: 'The UN-R100 revision is a demo assumption',
  },
} as const;

async function runFactoryToApproval(page: Page) {
  await expect(page.getByTestId('screen-factory')).toBeVisible();
  await expect(page.getByTestId('approve-button')).toBeVisible({ timeout: 60_000 });
}

for (const lang of ['ja', 'en'] as const) {
  const T = TEXT[lang];

  test(`demo steps 1-10 run to the end (${lang})`, async ({ page }) => {
    await page.goto(`${START}&lang=${lang}`);
    await expect(page.getByTestId('live-badge')).toHaveText(T.recorded);
    await expect(page.getByText(T.demoNote)).toBeVisible();

    // 1-2: R5 -> R3 shows the past-defect warning
    await page.getByTestId('r3-button').click();
    await expect(page.getByTestId('warning-card')).toContainText(T.oldWarning);

    // 3-4: Reject -> reason picker
    await page.getByTestId('reject-button').click();
    await expect(page.getByTestId('reasons-card')).toContainText(T.question);
    await expect(page.getByTestId('reason-free')).toBeVisible();

    // 5: "The regulation changed" issues ticket #128
    await page.getByTestId('reason-regulation').click();
    const toast = page.getByTestId('ticket-toast');
    await expect(toast).toContainText('#128');
    await expect(toast).toContainText(T.ticketType);
    await expect(toast).toContainText(T.ticketGoal);

    // 6: the Software Factory runs its steps
    await page.getByTestId('open-factory').click();
    await expect(page.getByTestId('lang-en')).toBeDisabled();
    await runFactoryToApproval(page);
    for (const step of ['research', 'diff', 'goal', 'planBrain', 'planAgent', 'planRoute']) {
      await expect(page.getByTestId(`step-${step}`)).toHaveAttribute('data-status', 'success');
      await expect(page.getByTestId(`step-${step}`)).toHaveAttribute('data-source', 'recorded');
    }
    // QA fails once, goes back to implement, and passes on the second attempt
    await expect(page.getByTestId('step-qa')).toHaveAttribute('data-status', 'success');
    await page.getByTestId('step-qa').click();
    await expect(page.getByTestId('step-log')).toContainText(T.qaFail);
    await expect(page.getByTestId('step-log')).toContainText('48');

    // 7: Before/After (the warning differs before and after)
    await page.getByTestId('step-beforeAfter').click();
    await expect(page.getByTestId('before-after')).toBeVisible();
    await expect(page.getByTestId('ba-after').getByTestId('route-added')).toHaveCount(1);
    await expect(page.getByTestId('ba-before').getByTestId('route-added')).toHaveCount(0);
    await expect(page.getByTestId('ba-after').getByTestId('agent-regulatory-version')).toHaveText('v1.1');

    // 8: no Deploy until approved; the approve button names the approver
    await expect(page.getByTestId('step-deploy')).toHaveAttribute('data-status', 'pending');
    await expect(page.getByTestId('step-approve')).toHaveAttribute('data-status', 'waiting');
    await expect(page.getByTestId('approve-button')).toContainText(T.approver);
    await page.getByTestId('approve-button').click();
    await expect(page.getByTestId('step-deploy')).toHaveAttribute('data-status', 'success');

    // 9: back on the design screen the update is applied (R returns to R5)
    await page.getByTestId('back-to-design').click();
    await expect(page.getByTestId('screen-design')).toBeVisible();
    await expect(page.getByTestId('deploy-chip')).toHaveText(T.deployed);
    await expect(page.getByTestId('r5-button')).toHaveClass(/is-active/);
    await expect(page.getByTestId('brain-node-added')).toHaveCount(1);
    await expect(page.getByTestId('agent-regulatory-version')).toHaveText('v1.1');
    await expect(page.getByTestId('route-added')).toHaveCount(1);

    // 10: the same edit sends a signal, then shows the new warning
    await page.getByTestId('r3-button').click();
    await expect(page.getByTestId('new-warning')).toContainText(T.newWarning);
    await expect(page.getByTestId('new-warning')).toContainText(T.source);

    // Start over from the new warning: back to the initial state in the same language
    await page.getByTestId('restart-button').click();
    await expect(page.getByTestId('new-warning')).toBeHidden();
    await expect(page.getByTestId('deploy-chip')).toHaveCount(0);
    await expect(page.getByTestId('brain-node-added')).toHaveCount(0);
    await expect(page.getByTestId('agent-regulatory-version')).toHaveText('v1.0');
    await expect(page.getByTestId(`lang-${lang}`)).toHaveClass(/is-active/);
    await page.getByTestId('r3-button').click();
    await expect(page.getByTestId('warning-card')).toContainText(T.oldWarning);
  });
}

test('other reasons are only recorded, and R5 -> R3 asks again', async ({ page }) => {
  await page.goto(`${START}&lang=ja`);
  await page.getByTestId('r3-button').click();
  await page.getByTestId('reject-button').click();
  await page.getByTestId('reason-cae').click();
  await expect(page.getByTestId('recorded-toast')).toBeVisible();
  await expect(page.getByTestId('recorded-toast')).toBeHidden();
  await expect(page.getByTestId('ticket-badge')).toHaveText(/チケットなし/);
  await page.getByTestId('r5-button').click();
  await page.getByTestId('r3-button').click();
  await expect(page.getByTestId('warning-card')).toBeVisible();
  // A free-text reason alone is recorded too
  await page.getByTestId('reject-button').click();
  await page.getByTestId('reason-free').fill('Rで干渉を避ける');
  await page.getByTestId('reason-submit').click();
  await expect(page.getByTestId('recorded-toast')).toBeVisible();
});

test('reload resumes the same scene; Shift+R resets and keeps the passphrase', async ({ page }) => {
  await page.goto(`${START}&lang=ja#live=rehearsal-token`);
  await expect.poll(() => new URL(page.url()).hash).toBe('');
  await page.getByTestId('r3-button').click();
  await page.getByTestId('reject-button').click();

  // Typing a capital R in the free-text field does not reset
  await page.getByTestId('reason-free').pressSequentially('R');
  await page.getByTestId('reason-free').press('Shift+R');
  await expect(page.getByTestId('reasons-card')).toBeVisible();

  await page.getByTestId('reason-regulation').click();
  await page.getByTestId('open-factory').click();
  await expect(page.getByTestId('step-research')).toHaveAttribute('data-status', 'success');

  await page.reload();
  await expect(page.getByTestId('screen-factory')).toBeVisible();
  await runFactoryToApproval(page);

  await page.getByTestId('approve-button').click();
  await page.reload();
  await expect(page.getByTestId('deployed-bar')).toBeVisible();

  await page.locator('body').click({ position: { x: 5, y: 5 } });
  // Same shape as a key press with Japanese input on: key is "Process", only code says KeyR
  await page.evaluate(() =>
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Process', code: 'KeyR', shiftKey: true, bubbles: true })),
  );
  await expect(page.getByTestId('screen-design')).toBeVisible();
  await expect(page.getByTestId('ticket-badge')).toHaveText(/チケットなし/);
  expect(await page.evaluate(() => sessionStorage.getItem('senpai.liveToken'))).toBe('rehearsal-token');

  // ?reset=1 is removed from the URL
  await page.goto('/?offline=1&reset=1');
  await expect.poll(() => new URL(page.url()).searchParams.has('reset')).toBe(false);
  // Without ?lang the screen opens in English
  await expect(page.getByTestId('lang-en')).toHaveClass(/is-active/);
  expect(await page.evaluate(() => sessionStorage.getItem('senpai.liveToken'))).toBe('rehearsal-token');
});
