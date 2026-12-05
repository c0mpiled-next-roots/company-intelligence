import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Header } from './components/Header';
import { LangContext, useT } from './i18n';
import { FactoryScreen } from './screens/factory/FactoryScreen';
import { DesignScreen } from './screens/design/DesignScreen';
import { DemoContext, type LiveStatus } from './state/context';
import { demoReducer, screenOf } from './state/demo';
import { bootState, saveState } from './state/persist';
import { getLiveToken, type UrlOptions } from './state/url';
import { ping } from './factory/api';
import { runFactory } from './factory/runner';

function session(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function isTyping(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el as HTMLElement).isContentEditable;
}

function DemoNote() {
  const { t } = useT();
  return <div className="demo-note">※ {t('header.demoNote')}</div>;
}

export function App({ opts }: { opts: UrlOptions }) {
  const [state, dispatch] = useReducer(demoReducer, undefined, () => bootState(session(), opts));
  const [token] = useState(getLiveToken);
  const [live, setLive] = useState<LiveStatus>(() => (opts.offline || !token ? 'recorded' : 'checking'));
  const speed = opts.fast ? 0.08 : 1;
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => saveState(session(), state), [state]);

  // Status check: ping only when a passphrase is present (does not call the LLM)
  useEffect(() => {
    if (opts.offline || !token) return;
    const ac = new AbortController();
    ping(token, ac.signal).then((r) => {
      if (!ac.signal.aborted) setLive(r.live ? 'live' : 'recorded');
    });
    return () => ac.abort();
  }, [opts.offline, token]);

  // Drive the factory steps; after a reload, resume where it left off
  const factoryActive = state.phase === 'factoryRunning';
  useEffect(() => {
    if (!factoryActive) return;
    const ac = new AbortController();
    runFactory(
      {
        dispatch,
        getState: () => stateRef.current,
        token: live === 'recorded' ? null : token,
        offline: opts.offline,
        speed,
      },
      ac.signal,
    ).catch((e) => console.error(e));
    return () => ac.abort();
    // Even if this starts before the live check finishes, each step falls back based on the API result
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [factoryActive]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Match the physical key: with Japanese input on, e.key arrives as "Process" instead of "R"
      const isR = e.code === 'KeyR' || e.key === 'R' || e.key === 'r';
      if (e.shiftKey && isR && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (isTyping(document.activeElement)) return;
        e.preventDefault();
        dispatch({ type: 'RESET' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ctx = useMemo(() => ({ state, dispatch, live, speed }), [state, live, speed]);
  const screen = screenOf(state.phase);

  return (
    <LangContext.Provider value={state.lang}>
      <DemoContext.Provider value={ctx}>
        <div className={`app screen-${screen}`}>
          <Header />
          {screen === 'design' ? <DesignScreen /> : <FactoryScreen />}
          <DemoNote />
        </div>
      </DemoContext.Provider>
    </LangContext.Provider>
  );
}
