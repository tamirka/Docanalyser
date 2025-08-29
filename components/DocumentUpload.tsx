
import React, { useState, useCallback } from 'react';
import { Document } from '../types';
import { UploadCloudIcon } from './Icons';

interface DocumentUploadProps {
  onClose: () => void;
  onAddDocument: (doc: Document) => void;
  t: (key: string) => string;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ onClose, onAddDocument, t }) => {
  const [file, setFile] = useState<File | null>(null);
  const [version, setVersion] = useState('1.0');
  const [tags, setTags] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        setFile(e.dataTransfer.files[0]);
        setError('');
    }
  }, []);
  
  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file.');
      return;
    }
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const newDocument: Document = {
        id: `doc-${Date.now()}`,
        name: file.name,
        content,
        version,
        tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
        uploadedAt: new Date(),
      };
      onAddDocument(newDocument);
      setIsUploading(false);
      onClose();
    };
    reader.onerror = () => {
        setError('Failed to read file.');
        setIsUploading(false);
    }
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-6 w-full max-w-lg m-4" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">{t('uploadNewDocument')}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label onDrop={handleDrop} onDragOver={handleDragOver} className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadCloudIcon className="w-10 h-10 mb-3 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">{t('dropFile')}</span></p>
                    {file && <p className="text-xs text-indigo-400">{file.name}</p>}
                </div>
                <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept=".txt,.md,.json" />
            </label>
          </div>
          <div>
            <label htmlFor="version" className="block text-sm font-medium text-gray-300 mb-1">{t('version')}</label>
            <input type="text" id="version" value={version} onChange={(e) => setVersion(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-300 mb-1">{t('tags')}</label>
            <input type="text" id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex justify-end space-x-3 rtl:space-x-reverse">
            <button type="button" onClick={onClose} disabled={isUploading} className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors disabled:opacity-50">{t('cancel')}</button>
            <button type="submit" disabled={!file || isUploading} className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isUploading ? t('uploading') : t('upload')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DocumentUpload;
