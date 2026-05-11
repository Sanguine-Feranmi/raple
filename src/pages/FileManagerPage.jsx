import { useState } from 'react';
import FileManagerSidebar from '../components/filemanager/FileManagerSidebar';
import FileCategoryGrid from '../components/filemanager/FileCategoryGrid';
import FileTable from '../components/filemanager/FileTable';
import UploadModal from '../components/filemanager/modals/UploadModal';
import { myFiles, sharedFiles } from '../data/fileManagerData';

const VIEW_DATA = {
  myFiles: { title: 'My Files',      files: myFiles,    showGrid: true  },
  shared:  { title: 'Shared Files',  files: sharedFiles, showGrid: false },
  recent:  { title: 'Recent Files',  files: myFiles,    showGrid: false },
  starred: { title: 'Starred Files', files: myFiles.filter(f => f.starred), showGrid: false },
  deleted: { title: 'Deleted Files', files: [],         showGrid: false },
};

export default function FileManagerPage() {
  const [activeView, setActiveView]   = useState('myFiles');
  const [showUpload, setShowUpload]   = useState(false);
  const view = VIEW_DATA[activeView] ?? VIEW_DATA.myFiles;

  return (
    <div className="flex h-full -m-6 overflow-hidden">
      <FileManagerSidebar
        activeView={activeView}
        onViewChange={setActiveView}
        onUpload={() => setShowUpload(true)}
      />

      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{view.title}</h2>
        {view.showGrid && <FileCategoryGrid />}
        {view.files.length > 0
          ? <FileTable files={view.files} />
          : <p className="text-sm text-gray-400 mt-8 text-center">No files found.</p>
        }
      </div>

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </div>
  );
}
