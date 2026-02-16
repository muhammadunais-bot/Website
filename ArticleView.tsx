
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Wand2, FileText, Loader2 } from 'lucide-react';
import { chatWithResearchAssistant, analyzeText } from '../services/geminiService';

const ResearchAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([
    { role: 'model', content: "Greetings. I am the HumanitiesRead Research Assistant. How can I assist you in your literature or linguistics research today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<'chat' | 'analysis'>('chat');
  const [analyzedText, setAnalyzedText] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [analysisType, setAnalysisType] = useState<'literary' | 'linguistic'>('literary');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chatWithResearchAssistant([], userMessage);
      setMessages(prev => [...prev, { role: 'model', content: response || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "An error occurred while connecting to the research engine." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunAnalysis = async () => {
    if (!analyzedText.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await analyzeText(analyzedText, analysisType);
      setAnalysisResult(result || '');
    } catch (error) {
      console.error(error);
      setAnalysisResult("Failed to perform analysis. Please check your text and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 h-[calc(100vh-10rem)]">
      <div className="bg-white border border-stone-200 shadow-xl h-full flex flex-col rounded-lg overflow-hidden">
        
        {/* Header Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50">
          <button 
            onClick={() => setAnalysisMode('chat')}
            className={`px-8 py-4 text-sm font-medium flex items-center transition-colors ${
              analysisMode === 'chat' ? 'bg-white border-t-2 border-t-stone-900 text-stone-900' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <Bot className="h-4 w-4 mr-2" />
            Research Chat
          </button>
          <button 
            onClick={() => setAnalysisMode('analysis')}
            className={`px-8 py-4 text-sm font-medium flex items-center transition-colors ${
              analysisMode === 'analysis' ? 'bg-white border-t-2 border-t-stone-900 text-stone-900' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Stylistic Analysis
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          {analysisMode === 'chat' ? (
            <div className="flex flex-col h-full">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] flex ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                        m.role === 'user' ? 'bg-stone-900 text-white ml-3' : 'bg-stone-200 text-stone-700 mr-3'
                      }`}>
                        {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                      </div>
                      <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                        m.role === 'user' ? 'bg-stone-900 text-stone-100' : 'bg-stone-100 text-stone-800'
                      }`}>
                        <div className="whitespace-pre-wrap">{m.content}</div>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-center space-x-2 text-stone-400 text-xs italic ml-11">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>The Research Assistant is thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-stone-200 bg-white">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask about literary theory, linguistic analysis, or research methodology..."
                    className="w-full pl-4 pr-12 py-3 bg-stone-50 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:bg-white transition-all text-sm"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={isLoading}
                    className="absolute right-2 p-2 bg-stone-900 text-white hover:bg-stone-800 disabled:bg-stone-300 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col p-6 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                <div className="space-y-4 flex flex-col">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-500 flex items-center">
                      <FileText className="h-3 w-3 mr-1" /> Input Text
                    </label>
                    <div className="flex space-x-2">
                       <button 
                        onClick={() => setAnalysisType('literary')}
                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter rounded-full border ${
                          analysisType === 'literary' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'
                        }`}
                       >
                         Literary
                       </button>
                       <button 
                        onClick={() => setAnalysisType('linguistic')}
                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter rounded-full border ${
                          analysisType === 'linguistic' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'
                        }`}
                       >
                         Linguistic
                       </button>
                    </div>
                  </div>
                  <textarea
                    value={analyzedText}
                    onChange={(e) => setAnalyzedText(e.target.value)}
                    placeholder="Paste a passage of text here to perform a deep academic analysis..."
                    className="flex-1 w-full p-4 text-sm bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white font-serif resize-none"
                  />
                  <button 
                    onClick={handleRunAnalysis}
                    disabled={isLoading || !analyzedText.trim()}
                    className="w-full bg-stone-900 text-white py-3 font-medium flex items-center justify-center hover:bg-stone-800 disabled:bg-stone-300 transition-all"
                  >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Sparkles className="h-5 w-5 mr-2" />}
                    Run Deep Analysis
                  </button>
                </div>

                <div className="space-y-4 flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-500 flex items-center">
                    <Sparkles className="h-3 w-3 mr-1" /> Analysis Result
                  </label>
                  <div className="flex-1 bg-stone-50 border border-stone-200 p-6 overflow-y-auto text-sm leading-relaxed serif-body text-stone-800 whitespace-pre-wrap">
                    {analysisResult || (
                      <div className="h-full flex flex-col items-center justify-center text-stone-400 italic">
                        <Wand2 className="h-8 w-8 mb-2 opacity-20" />
                        Analysis results will appear here.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResearchAssistant;
