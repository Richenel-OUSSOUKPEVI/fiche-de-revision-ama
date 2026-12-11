import katex from 'katex';
import { Fragment } from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderInlineMath(segment: string, keyPrefix: string) {
  const parts = segment.split(/(\$[^$]+\$)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const latex = part.slice(1, -1);
      try {
        const html = katex.renderToString(latex, {
          throwOnError: false,
          displayMode: false,
        });
        return (
          <span
            key={`${keyPrefix}-m-${idx}`}
            className="inline-block align-middle"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return <span key={`${keyPrefix}-t-${idx}`}>{latex}</span>;
      }
    }
    return <Fragment key={`${keyPrefix}-t-${idx}`}>{part}</Fragment>;
  });
}

export function MathText({ text, className = '' }: MathTextProps) {
  const codeBlocks = text.split(/(\[\[code\]\][\s\S]*?\[\[\/code\]\])/g);

  return (
    <span className={className}>
      {codeBlocks.map((block, index) => {
        if (block.startsWith('[[code]]') && block.endsWith('[[/code]]')) {
          const code = block.slice(8, -9);
          return (
            <pre
              key={`code-${index}`}
              className="mt-3 mb-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 font-mono text-sm leading-relaxed text-slate-100"
            >
              <code>{code}</code>
            </pre>
          );
        }
        return (
          <Fragment key={`seg-${index}`}>
            {renderInlineMath(block, `seg-${index}`)}
          </Fragment>
        );
      })}
    </span>
  );
}
