
import React from 'react';
import { Document } from '../types';
import { FileTextIcon, Trash2Icon } from './Icons';

interface DocumentListProps {
  documents: Document[];
  selectedDocumentId: string | null;
  onSelectDocument: (id: string) => void;
  onDeleteDocument: (id: string) => void;
  onOpenUploadModal: () => void;
  t: (key: string) => string;
}

const DocumentListItem: React.FC<{
  doc: Document;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
}> = ({ doc, isSelected, onSelect, onDelete }) => (
    <div
        onClick={onSelect}
        className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
        isSelected ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'
        }`}
    >
        <div className="flex items-center min-w-0">
            <FileTextIcon className="w-6 h-6 flex-shrink-0 text-gray-400 me-3" />
            <div className="flex-grow min-w-0">
                <p className="font-semibold truncate">{doc.name}</p>
                <p className="text-xs text-gray-400">
                v{doc.version} - {doc.tags.join(', ')}
                </p>
            </div>
        </div>
        <button
            onClick={onDelete}
            className="p-1 rounded-full text-gray-400 hover:bg-red-500 hover:text-white transition-colors flex-shrink-0 ms-2"
            aria-label="Delete document"
        >
            <Trash2Icon className="w-4 h-4" />
        </button>
    </div>
);


const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  selectedDocumentId,
  onSelectDocument,
  onDeleteDocument,
  onOpenUploadModal,
  t,
}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold">{t('documents')}</h2>
        <button
          onClick={onOpenUploadModal}
          className="bg-indigo-600 text-white px-3 py-1.5 text-sm rounded-md hover:bg-indigo-500 transition-colors"
        >
          {t('uploadDocument')}
        </button>
      </div>
      <div className="flex-grow p-2 overflow-y-auto">
        {documents.length > 0 ? (
          <div className="space-y-2">
            {documents.map((doc) => (
              <DocumentListItem
                key={doc.id}
                doc={doc}
                isSelected={doc.id === selectedDocumentId}
                onSelect={() => onSelectDocument(doc.id)}
                onDelete={(e) => {
                  e.stopPropagation();
                  onDeleteDocument(doc.id);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-10">
            <p>{t('noDocuments')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentList;
