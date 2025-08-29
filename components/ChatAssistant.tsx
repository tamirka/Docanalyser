
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Document } from '../types';
import { BotIcon, UserIcon, SendIcon } from './Icons';

interface ChatAssistantProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  selectedDocument: Document | undefined;
  t: (key: string) => string;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({
  messages,
  onSendMessage,
  isLoading,
  selectedDocument,
  t,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSend = () => {
    if (input.trim() && !isLoading && selectedDocument) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold">{t('aiAssistant')}</h2>
      </div>
      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'ai' && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center"><BotIcon className="w-5 h-5 text-white" /></div>}
            
            <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl ${msg.sender === 'user' ? 'bg-gray-700 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              {msg.references && msg.references.length > 0 && (
                <div className="mt-3 pt-2 border-t border-gray-600">
                    <h4 className="text-xs font-bold text-gray-400 mb-1">{t('basedOn')}:</h4>
                    <ul className="space-y-1">
                        {msg.references.map((ref, index) => (
                           <li key={index} className="text-xs text-gray-400 italic bg-gray-800/50 p-2 rounded">"{ref}"</li>
                        ))}
                    </ul>
                </div>
              )}
            </div>

            {msg.sender === 'user' && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center"><UserIcon className="w-5 h-5 text-gray-300" /></div>}
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-3 justify-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center"><BotIcon className="w-5 h-5 text-white" /></div>
                <div className="max-w-xs p-3 rounded-xl bg-gray-700 text-gray-200 rounded-bl-none flex items-center space-x-2">
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-0"></div>
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-150"></div>
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-300"></div>
                   <span className="text-sm text-gray-400">{t('generatingResponse')}</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center bg-gray-700 rounded-lg">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={selectedDocument ? t('askAboutDocument') : t('noDocumentSelected')}
            className="flex-grow bg-transparent p-3 text-sm text-white placeholder-gray-400 focus:outline-none resize-none"
            rows={1}
            disabled={!selectedDocument || isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading || !selectedDocument}
            className="p-3 text-gray-400 hover:text-indigo-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
