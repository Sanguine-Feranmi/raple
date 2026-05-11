import { ArrowRight } from 'lucide-react';

const ReadMoreBtn = ({ dark }) => (
  <button className={`border rounded-full px-4 py-1.5 text-sm font-medium flex items-center gap-1.5 w-fit hover:opacity-80 transition-opacity
    ${dark ? 'border-white/30 bg-black/40 text-white' : 'border-blue-400 text-blue-500 hover:bg-blue-50'}`}>
    Read More <ArrowRight size={14} />
  </button>
);

const CardLink = ({ label, dark }) => (
  <button className={`text-sm font-medium flex items-center gap-1 hover:underline transition-colors
    ${dark ? 'text-white hover:text-gray-300' : 'text-blue-500'}`}>
    {label} <ArrowRight size={14} />
  </button>
);

export default function ImageCard({ image, variant, links = [] }) {
  if (variant === 'overlay') return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden relative min-h-[280px]">
      {image && <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />}
      {!image && <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600" />}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <p className="text-base font-semibold text-white mb-1">Card Title Here</p>
        <p className="text-sm text-white/80 mb-3">Some quick example text to build on the card title.</p>
        <ReadMoreBtn dark />
      </div>
    </div>
  );

  if (variant === 'dark-text') return (
    <div className="bg-gray-900 text-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col justify-between min-h-[280px]">
      <div>
        <p className="text-base font-semibold text-white mb-2">Card Title Here</p>
        <p className="text-sm text-gray-400 leading-relaxed">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
      </div>
      <div className="mt-4">
        {links.map((l, i) => <CardLink key={i} label={l} dark />)}
      </div>
    </div>
  );

  if (variant === 'image-only-links') return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {image
        ? <img src={image} alt="" className="w-full h-44 object-cover" />
        : <div className="w-full h-44 bg-gradient-to-br from-green-400 to-teal-500" />}
      <div className="p-4">
        <p className="text-base font-semibold text-gray-900 mb-2">Card Title Here</p>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">Some quick example text to build on the card title.</p>
        <div className="flex items-center gap-4 flex-wrap">
          {links.map((l, i) => <CardLink key={i} label={l} />)}
        </div>
      </div>
    </div>
  );

  // default: bottom-content
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {image
        ? <img src={image} alt="" className="w-full h-44 object-cover" />
        : <div className="w-full h-44 bg-gradient-to-br from-blue-400 to-indigo-500" />}
      <div className="p-4">
        <p className="text-base font-semibold text-gray-900 mb-2">Card Title Here</p>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
        <ReadMoreBtn />
      </div>
    </div>
  );
}
