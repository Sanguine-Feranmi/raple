const variants = {
  light:     { wrap: 'bg-white border border-gray-200',   title: 'text-gray-900', body: 'text-gray-600' },
  dark:      { wrap: 'bg-gray-900',                        title: 'text-white',    body: 'text-gray-400' },
  primary:   { wrap: 'bg-blue-500',                        title: 'text-white',    body: 'text-blue-100' },
  secondary: { wrap: 'bg-yellow-400',                      title: 'text-gray-900', body: 'text-gray-800' },
  success:   { wrap: 'bg-emerald-500',                     title: 'text-white',    body: 'text-white/80' },
  warning:   { wrap: 'bg-amber-500',                       title: 'text-white',    body: 'text-white/80' },
  danger:    { wrap: 'bg-red-500',                         title: 'text-white',    body: 'text-white/80' },
};

export default function ColorCard({ variant = 'light', title = 'Card Title', body = 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' }) {
  const v = variants[variant] ?? variants.light;
  return (
    <div className={`rounded-xl p-5 ${v.wrap}`}>
      <p className={`text-base font-semibold mb-2 ${v.title}`}>{title}</p>
      <p className={`text-sm leading-relaxed ${v.body}`}>{body}</p>
    </div>
  );
}
