
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { Message } from '../types';
import { SendIcon, UserIcon } from './IconComponents';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


const AIBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [previewHtml, setPreviewHtml] = useState<string>('<!-- Your website preview will appear here -->');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: "Hello! I'm Doveable AI. Describe the website you'd like me to build, or ask me to modify the current one." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    const userMessage: Message = { sender: 'user', text: prompt };
    setMessages(prev => [...prev, userMessage]);
    setPrompt('');

    const generationPrompt = `
      You are an expert web developer AI named Doveable. Your goal is to help a user build a website iteratively through conversation.

      **Instructions:**
      1.  Analyze the user's request and the "CURRENT HTML".
      2.  If the "CURRENT HTML" is just a placeholder comment like "<!-- Your website preview will appear here -->", generate a new, complete, single-file website from scratch based on the user's request.
      3.  If there is existing "CURRENT HTML", modify it according to the user's new request.
      4.  Your response MUST be a valid JSON object.
      5.  The JSON object must contain two keys: "htmlCode" (the complete, updated HTML) and "chatResponse" (a friendly, concise message to the user explaining the changes you made).
      6.  The "htmlCode" must be a single string containing the full HTML. All CSS should be in a <style> tag in the <head> and all JS in a <script> tag before the closing </body>. Use placeholder images from https://picsum.photos if needed.
      7.  The "chatResponse" should be conversational and helpful. For example: "I've updated the color scheme to be dark mode and added a contact form as you requested." or "Here is the initial design for your photography portfolio. Let me know what you'd like to change!".

      **CURRENT HTML:**
      \`\`\`html
      ${previewHtml}
      \`\`\`

      **User's Request:**
      "${userMessage.text}"
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: generationPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              htmlCode: { type: Type.STRING },
              chatResponse: { type: Type.STRING },
            },
            required: ['htmlCode', 'chatResponse'],
          }
        }
      });

      const responseText = response.text.trim();
      if (!responseText.startsWith('{') || !responseText.endsWith('}')) {
          throw new Error("Received a non-JSON response from the AI. Please try rephrasing your request.");
      }
      const result = JSON.parse(responseText);

      if (result.htmlCode && result.chatResponse) {
        setPreviewHtml(result.htmlCode);
        const aiMessage: Message = { sender: 'ai', text: result.chatResponse };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error("Invalid response format from AI. The JSON object is missing required keys.");
      }
    } catch (err) {
      console.error("Error generating website code:", err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      const aiErrorMessage: Message = { sender: 'ai', text: `Sorry, I ran into an error: ${errorMessage}` };
      setMessages(prev => [...prev, aiErrorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleGenerate();
    }
  };


  return (
    <div className="h-full flex bg-gray-100">
      {/* Chat Interface */}
      <div className="w-full md:w-1/3 flex flex-col bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">AI Builder Chat</h2>
          <p className="text-sm text-gray-500">Describe or modify the website you want to create.</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  AI
                </div>
              )}
              <div className={`max-w-xs md:max-w-sm rounded-2xl px-4 py-2 ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                 <p className="text-sm">{msg.text}</p>
              </div>
               {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 shrink-0">
                  <UserIcon className="w-5 h-5"/>
                </div>
              )}
            </div>
          ))}
           <div ref={messagesEndRef} />
        </div>
        
        <div className="p-4 border-t border-gray-200 bg-white">
           {error && <p className="text-red-500 text-sm mb-2">Error: {error}</p>}
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={'e.g., "Make the header blue" or "Create a site for a coffee shop"'}
              className="w-full p-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition-colors"
              rows={3}
              disabled={isLoading}
            />
            <button 
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
              aria-label="Send message"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <SendIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Live Preview */}
      <div className="w-2/3 hidden md:block bg-gray-200 p-4">
        <div className="w-full h-full bg-white rounded-lg shadow-inner overflow-hidden border border-gray-300">
           <iframe
                srcDoc={previewHtml}
                className="w-full h-full border-0"
                title="Live Preview"
                sandbox="allow-scripts allow-same-origin"
            />
        </div>
      </div>
    </div>
  );
};

export default AIBuilder;
