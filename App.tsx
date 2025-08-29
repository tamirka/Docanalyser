
import React, { useState, useCallback, useEffect } from 'react';
import { translations } from './constants';
import { Language, Document, ChatMessage } from './types';
import Header from './components/Header';
import DocumentList from './components/DocumentList';
import DocumentUpload from './components/DocumentUpload';
import DocumentViewer from './components/DocumentViewer';
import ChatAssistant from './components/ChatAssistant';
import { askQuestionAboutDocument } from './services/geminiService';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const [highlightedReferences, setHighlightedReferences] = useState<string[]>([]);

  const t = useCallback((key: string) => {
    return translations[language][key] || key;
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === Language.AR ? 'rtl' : 'ltr';
  }, [language]);

  const selectedDocument = documents.find(doc => doc.id === selectedDocumentId);

  useEffect(() => {
    setChatMessages([]);
    setHighlightedReferences([]);
  }, [selectedDocumentId]);

  const handleAddDocument = (doc: Document) => {
    setDocuments(prev => [...prev, doc]);
    setSelectedDocumentId(doc.id);
    setUploadModalOpen(false);
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== docId));
    if (selectedDocumentId === docId) {
      setSelectedDocumentId(null);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!selectedDocument) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: message };
    setChatMessages(prev => [...prev, userMessage]);
    setIsAiLoading(true);
    setHighlightedReferences([]);

    try {
      const { answer, references } = await askQuestionAboutDocument(selectedDocument.content, message, chatMessages);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: answer,
        references: references,
      };
      setChatMessages(prev => [...prev, aiMessage]);
      setHighlightedReferences(references);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: t('errorProcessing'),
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAiLoading(false);
    }
  };


  return (
    <div className={`flex flex-col h-screen bg-gray-900 text-gray-100 font-sans ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      <Header
        language={language}
        setLanguage={setLanguage}
        t={t}
      />
      <main className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-4 p-4 overflow-hidden">
        <div className="md:col-span-3 flex flex-col bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <DocumentList
            documents={documents}
            selectedDocumentId={selectedDocumentId}
            onSelectDocument={setSelectedDocumentId}
            onDeleteDocument={handleDeleteDocument}
            onOpenUploadModal={() => setUploadModalOpen(true)}
            t={t}
          />
        </div>
        <div className="md:col-span-5 flex flex-col bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <DocumentViewer 
            document={selectedDocument} 
            highlightedReferences={highlightedReferences}
            t={t}
          />
        </div>
        <div className="md:col-span-4 flex flex-col bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <ChatAssistant 
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            isLoading={isAiLoading}
            selectedDocument={selectedDocument}
            t={t}
          />
        </div>
      </main>
      {isUploadModalOpen && (
        <DocumentUpload
          onClose={() => setUploadModalOpen(false)}
          onAddDocument={handleAddDocument}
          t={t}
        />
      )}
    </div>
  );
};

export default App;
