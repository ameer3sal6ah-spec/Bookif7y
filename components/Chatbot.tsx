import React, { useState, useRef, useEffect, useContext } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Hotel } from '../types';
import { XMarkIcon, PaperAirplaneIcon, SparklesIcon } from './icons';
import { LanguageContext } from '../locales';

interface ChatbotProps {
    onClose: () => void;
    hotels: Hotel[];
}

interface Message {
    role: 'user' | 'model';
    text: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, hotels }) => {
    const { t } = useContext(LanguageContext);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        // Initial message from the chatbot
        setMessages([{
            role: 'model',
            text: t('chatbotWelcome')
        }]);
    }, [t]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const hotelContext = hotels.map(h => 
                `- ${h.name} in ${h.location} (Rating: ${h.rating}, Price: $${h.pricePerNight})`
            ).join('\n');

            const prompt = `You are a helpful AI assistant for the Bookify hotel booking site.
            Answer the user's question based ONLY on the provided hotel data.
            Keep your answers friendly and concise.
            
            Hotel Data:
            ${hotelContext}
            
            User's Question: "${input}"`;
            
            const responseStream = await ai.models.generateContentStream({
                model: "gemini-2.5-flash",
                contents: prompt,
            });

            let streamedText = '';
            const placeholderMessage: Message = { role: 'model', text: '' };
            setMessages(prev => [...prev, placeholderMessage]);

            for await (const chunk of responseStream) {
                streamedText += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = streamedText;
                    return newMessages;
                });
            }

        } catch (error) {
            console.error("Chatbot error:", error);
            setMessages(prev => [...prev, { role: 'model', text: t('chatbotError') }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 end-4 w-full max-w-sm h-3/4 max-h-[600px] bg-white dark:bg-slate-800 rounded-xl shadow-2xl flex flex-col z-50 animate-fade-in-up">
            <header className="flex items-center justify-between p-4 border-b dark:border-slate-700 bg-gray-50 dark:bg-slate-700 rounded-t-xl">
                 <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <SparklesIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">{t('aiTravelAssistant')}</h2>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <XMarkIcon className="h-6 w-6" />
                </button>
            </header>
            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white flex-shrink-0 text-sm font-bold">AI</div>}
                        <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && messages.length > 0 && messages[messages.length - 1].role !== 'model' && (
                     <div className="flex items-end gap-2">
                         <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white flex-shrink-0 text-sm font-bold">AI</div>
                         <div className="max-w-[80%] p-3 rounded-2xl bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-bl-none">
                            <div className="flex items-center justify-center space-x-1">
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                            </div>
                         </div>
                     </div>
                 )}
                <div ref={messagesEndRef} />
            </main>
            <footer className="p-4 border-t dark:border-slate-700 bg-white dark:bg-slate-800 rounded-b-xl">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2 rtl:space-x-reverse">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={t('askAboutHotels')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-700 dark:border-slate-600 dark:text-gray-200"
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading || !input.trim()} className="bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700 disabled:bg-indigo-300 transition">
                        <PaperAirplaneIcon className="h-5 w-5" />
                    </button>
                </form>
            </footer>
        </div>
    );
};

export default Chatbot;