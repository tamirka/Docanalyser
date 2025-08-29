
import React, { useState, useMemo } from 'react';
import { Document } from '../types';

interface DocumentViewerProps {
  document: Document | undefined;
  highlightedReferences: string[];
  t: (key: string) => string;
}

const HighlightedContent: React.FC<{text: string; highlights: string[]}> = ({ text, highlights }) => {
    if (!highlights.length) {
        return <>{text}</>;
    }

    const parts = text.split(new RegExp(`(${highlights.join('|')})`, 'gi'));
    
    return (
        <span>
            {parts.map((part, index) => {
                const isHighlight = highlights.some(h => h.toLowerCase() === part.toLowerCase());
                return isHighlight ? (
                    <mark key={index} className="bg-yellow-500 text-black rounded px-1">
                        {part}
                    </mark>
                ) : (
                    <span key={index}>{part}</span>
                );
            })}
        </span>
    );
};


const DocumentViewer: React.FC<DocumentViewerProps> = ({ document, highlightedReferences, t }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const allHighlights = useMemo(() => {
    const searchHighlights = searchTerm.trim() ? [searchTerm.trim()] : [];
    return [...new Set([...highlightedReferences, ...searchHighlights])];
  }, [searchTerm, highlightedReferences]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold mb-2">{t('documentViewer')}</h2>
        {document && (
             <input
             type="text"
             placeholder={t('searchInDocument')}
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 text-white focus:ring-indigo-500 focus:border-indigo-500"
           />
        )}
      </div>
      <div className="flex-grow p-4 overflow-y-auto">
        {document ? (
          <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans">
            <HighlightedContent text={document.content} highlights={allHighlights} />
          </pre>
        ) : (
          <div className="text-center text-gray-500 pt-10">
            <p>{t('selectDocumentToView')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentViewer;
