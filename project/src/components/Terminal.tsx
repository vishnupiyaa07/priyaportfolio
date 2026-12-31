import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { TerminalSquare } from 'lucide-react';
import { terminalResponses } from '@/data/portfolioData';
import { SectionHeading, Orb } from './ui';
import { useReducedMotion } from '@/hooks/usePortfolio';

interface Line {
  text: string;
  kind: 'cmd' | 'out' | 'error';
}

const COMMANDS = ['help', 'about', 'skills', 'education', 'projects', 'experience', 'contact', 'clear'];
const WELCOME = ['Welcome to the interactive terminal.', "Type 'help' to see available commands."];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME.map((text) => ({ text, kind: 'out' as const })));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [typed, setTyped] = useState('');
  const [demoDone, setDemoDone] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, typed]);

  useEffect(() => {
    if (reduced || demoDone) return;
    let i = 0;
    const str = 'help';
    const id = setInterval(() => {
      i++;
      setTyped(str.slice(0, i));
      if (i >= str.length) {
        clearInterval(id);
        setTimeout(() => {
          setTyped('');
          setDemoDone(true);
          setLines((prev) =>
            prev.some((l) => l.kind === 'cmd')
              ? prev
              : [...prev, { text: 'help', kind: 'cmd' }, ...terminalResponses.help.map((text) => ({ text, kind: 'out' as const }))]
          );
        }, 500);
      }
    }, 130);
    return () => clearInterval(id);
  }, [reduced, demoDone]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const next: Line[] = [{ text: raw.trim(), kind: 'cmd' }];
    if (cmd === 'clear') {
      setLines([]);
    } else if (COMMANDS.includes(cmd)) {
      next.push(...terminalResponses[cmd].map((text) => ({ text, kind: 'out' as const })));
      setLines((prev) => [...prev, ...next]);
    } else {
      next.push({ text: `command not found: ${cmd}. Type 'help' for available commands.`, kind: 'error' });
      setLines((prev) => [...prev, ...next]);
    }
    setHistory((h) => [raw.trim(), ...h]);
    setHistIdx(-1);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(input);
    setInput('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length) {
        const next = Math.min(histIdx + 1, history.length - 1);
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histIdx - 1;
      setHistIdx(next);
      setInput(next >= 0 ? history[next] : '');
    }
  };

  const colorFor = (kind: Line['kind']) =>
    kind === 'cmd' ? '#22D3EE' : kind === 'error' ? '#F87171' : 'var(--text-2)';

  return (
    <section id="terminal" className="relative py-24 md:py-32 overflow-hidden">
      <Orb className="h-[300px] w-[300px] top-20 -right-32 opacity-20" color="#22D3EE" />
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <SectionHeading kicker="Interactive" title="Developer Terminal" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass glow-card overflow-hidden rounded-2xl"
          style={{ background: 'rgba(2, 6, 17, 0.82)' }}
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#F87171]" />
            <span className="h-3 w-3 rounded-full bg-[#FBBF24]" />
            <span className="h-3 w-3 rounded-full bg-[#34D399]" />
            <span className="ml-3 flex items-center gap-2 text-xs text-slate-400">
              <TerminalSquare size={13} /> vishnupriya@portfolio — bash
            </span>
          </div>

          <div
            ref={bodyRef}
            className="h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed cursor-text"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line, i) => (
              <div key={i} className={line.kind === 'error' ? 'text-[#F87171]' : ''} style={{ color: colorFor(line.kind) }}>
                {line.kind === 'cmd' ? (
                  <span>
                    <span className="text-[#34D399]">vishnupriya@portfolio</span>
                    <span className="text-slate-500">:~$ </span>
                    {line.text}
                  </span>
                ) : (
                  <span className="whitespace-pre-wrap">{line.text}</span>
                )}
              </div>
            ))}

            <form onSubmit={onSubmit} className="mt-1 flex items-center">
              <span className="shrink-0">
                <span className="text-[#34D399]">vishnupriya@portfolio</span>
                <span className="text-slate-500">:~$&nbsp;</span>
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="w-full bg-transparent outline-none"
                style={{ color: '#F8FAFC', caretColor: '#22D3EE' }}
                aria-label="Terminal input"
                autoComplete="off"
                spellCheck={false}
              />
              <span className="cursor-blink -ml-1 h-4 w-2 bg-[#22D3EE]" aria-hidden />
            </form>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
            {COMMANDS.filter((c) => c !== 'clear').map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  run(cmd);
                  inputRef.current?.focus();
                }}
                className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#22D3EE] transition-colors hover:bg-white/10"
              >
                {cmd}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
