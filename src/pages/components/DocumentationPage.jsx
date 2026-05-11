import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import CodeBlock  from '../../components/docs/CodeBlock';
import FileTree   from '../../components/docs/FileTree';
import { sampleCode, fileTreeData } from '../../data/docsData';

const sections = [
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'customizations',  label: 'Customizations'  },
  { id: 'design-file',     label: 'Design File'     },
  { id: 'source-credits',  label: 'Source & Credits' },
];

function DocsSidebar({ active, onSelect }) {
  return (
    <div className="w-48 flex-shrink-0 pr-4">
      <div className="sticky top-6">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
          Documentation
        </p>
        {sections.map(s => (
          <button key={s.id} onClick={() => onSelect(s.id)}
            className={`w-full text-left text-sm py-1.5 px-2 rounded-lg transition-colors mb-0.5
              ${active === s.id
                ? 'text-blue-500 bg-blue-50 font-medium'
                : 'text-gray-600 hover:text-blue-500 hover:bg-blue-50'}`}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function GettingStartedContent() {
  return (
    <div className="flex-1 pl-6 min-w-0">
      <PageHeader title="Getting Started" breadcrumb={['Home', 'Components', 'Documentation', 'Getting Started']} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">Heading 01</h1>
      <h2 className="text-3xl font-bold text-gray-900 mb-3">Heading 02</h2>
      <h3 className="text-2xl font-semibold text-gray-900 mb-6">Heading 03</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <p className="text-sm text-gray-600 leading-relaxed">
          Zakir Soft is a{' '}
          <a className="text-blue-500 underline hover:text-blue-600 cursor-pointer">Software company</a>
          {' '}and Software Development Training Institute. We have passionate teams like Full Stack
          Laravel Developer, Android Developer, UI/UX Designer. We have management system softwares
          for the local market. We also have eCommerce systems for your online business.{' '}
          <strong className="font-semibold text-gray-900">Highlight Text</strong>
        </p>
        <ul className="space-y-1">
          {['Bullet List', 'Bullet List', 'Bullet List'].map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-gray-400">·</span> {item}
            </li>
          ))}
        </ul>
        <ol className="list-decimal list-inside space-y-1">
          {['Number List', 'Number List', 'Number List'].map((item, i) => (
            <li key={i} className="text-sm text-gray-600">{item}</li>
          ))}
        </ol>
      </div>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Code Block</h2>
      <CodeBlock code={sampleCode} />

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">File Structure</h2>
      <FileTree nodes={fileTreeData} />
    </div>
  );
}

function PlaceholderContent({ section }) {
  const label = sections.find(s => s.id === section)?.label ?? section;
  return (
    <div className="flex-1 pl-6">
      <PageHeader title={label} breadcrumb={['Home', 'Components', 'Documentation', label]} />
      <p className="text-sm text-gray-500">Content for {label} coming soon.</p>
    </div>
  );
}

export default function DocumentationPage() {
  const [active, setActive] = useState('getting-started');

  return (
    <div className="flex gap-0">
      <DocsSidebar active={active} onSelect={setActive} />
      {active === 'getting-started'
        ? <GettingStartedContent />
        : <PlaceholderContent section={active} />}
    </div>
  );
}
