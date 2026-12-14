import React from 'react';
import { parseMarkdownBlocks } from '../utils/noteshareLogic';

interface MarkdownViewerProps {
  content: string;
}

function renderInlineText(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 border border-slate-200"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length >= 2) {
      return (
        <em key={idx} className="italic text-slate-800">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-4 text-slate-700 leading-relaxed text-[15px]">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case 'h1':
            return (
              <h2
                key={index}
                className="text-xl sm:text-2xl font-bold text-slate-900 pt-1 pb-2 border-b border-slate-200"
              >
                {renderInlineText(block.text)}
              </h2>
            );
          case 'h2':
            return (
              <h3
                key={index}
                className="text-lg font-semibold text-slate-900 pt-3"
              >
                {renderInlineText(block.text)}
              </h3>
            );
          case 'h3':
            return (
              <h4
                key={index}
                className="text-base font-semibold text-blue-700 pt-2"
              >
                {renderInlineText(block.text)}
              </h4>
            );
          case 'formula':
            return (
              <div
                key={index}
                className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 font-mono text-sm text-slate-900 overflow-x-auto space-y-1"
              >
                {block.lines.map((line, lineIdx) => (
                  <div key={lineIdx} className="whitespace-pre">
                    {line}
                  </div>
                ))}
              </div>
            );
          case 'code':
            return (
              <pre
                key={index}
                className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 font-mono text-xs sm:text-sm text-slate-900 overflow-x-auto"
              >
                <code>{block.lines.join('\n')}</code>
              </pre>
            );
          case 'quote':
            return (
              <div
                key={index}
                className="rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950"
              >
                {renderInlineText(block.text)}
              </div>
            );
          case 'ul':
            return (
              <ul
                key={index}
                className="list-disc pl-5 space-y-1.5 text-slate-700"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{renderInlineText(item)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol
                key={index}
                className="list-decimal pl-5 space-y-1.5 text-slate-700"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{renderInlineText(item)}</li>
                ))}
              </ol>
            );
          case 'p':
          default:
            return (
              <p key={index} className="text-slate-700">
                {renderInlineText(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
