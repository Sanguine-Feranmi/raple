import { useState } from 'react';
import { Copy } from 'lucide-react';

function highlight(code) {
  const lines = code.split('\n');
  return lines.map((line, i) => {
    const parts = [];
    let rest = line;

    // HTML tags
    rest = rest.replace(/(<\/?[\w\s="/.':;#-\/\?]+>)/g, m =>
      `<span class="text-orange-400">${m}</span>`
    );
    // CSS property
    rest = rest.replace(/(\b[a-z-]+)(?=\s*:)/g, m =>
      `<span class="text-green-400">${m}</span>`
    );
    // CSS values (after colon)
    rest = rest.replace(/:\s*([^;{}\n]+)/g, (m, val) =>
      `: <span class="text-yellow-300">${val}</span>`
    );
    // class attribute values
    rest = rest.replace(/class="([^"]+)"/g, (m, val) =>
      `class="<span class="text-sky-400">${val}</span>"`
    );

    return (
      <div key={i} className="text-gray-300" dangerouslySetInnerHTML={{ __html: rest || '\u00A0' }} />
    );
  });
}

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(code);
    } catch {
      const el = document.createElement('textarea');
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 rounded-xl p-5 relative mb-6 overflow-x-auto">
      <button onClick={handleCopy}
        className="absolute top-3 right-3 bg-gray-700 text-gray-300 text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-gray-600 active:bg-gray-500 transition-colors flex items-center gap-1.5">
        <Copy size={12} />
        {copied ? 'Copied!' : 'Copy'}
      </button>
      <pre className="font-mono text-sm leading-relaxed">
        {highlight(code)}
      </pre>
    </div>
  );
}
