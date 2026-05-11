import { useState } from 'react';
import { CloudUpload } from 'lucide-react';
import ModalOverlay from '../../ui/ModalOverlay';

export default function UploadModal({ onClose }) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <ModalOverlay onClose={onClose}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
        className={`bg-white rounded-2xl shadow-xl w-full max-w-md p-10 flex flex-col items-center text-center transition-colors ${
          dragOver ? 'border-2 border-dashed border-blue-400 bg-blue-50' : ''
        }`}
      >
        <CloudUpload size={48} className="text-gray-300 mb-4" strokeWidth={1.5} />
        <h3 className="text-base font-semibold text-gray-900 mb-1">Upload new file or folder</h3>
        <p className="text-sm text-gray-400">
          Drag and drop a file or{' '}
          <label className="text-blue-500 underline cursor-pointer hover:text-blue-600">
            browse file
            <input type="file" className="hidden" />
          </label>
        </p>
      </div>
    </ModalOverlay>
  );
}
