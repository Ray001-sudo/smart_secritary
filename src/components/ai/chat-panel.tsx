'use client';

import { useState, useRef, useEffect } from 'react';
import { readStreamableValue } from 'ai/rsc';
import { chatWithScan } from '@/actions/ai-chat';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';

export function ChatPanel({ context }: { context: string }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    const { output } = await chatWithScan([...messages, userMsg], context);
    
    let streamContent = '';
    for await (const delta of readStreamableValue(output)) {
      streamContent += delta;
      setMessages(prev => {
        const otherMsgs = prev.slice(0, -1);
        const lastMsg = prev[prev.length - 1];
        if (lastMsg?.role === 'assistant') {
          return [...otherMsgs, { role: 'assistant', content: streamContent }];
        }
        return [...prev, { role: 'assistant', content: streamContent }];
      });
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-slate-50 border rounded-xl overflow-hidden">
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {messages.length === 0 && (
          <p className="text-center text-slate-400 mt-10">Ask a question about your scan...</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`mb-4 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
              m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-800 shadow-sm'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
      </ScrollArea>
      <form onSubmit={handleSubmit} className="p-4 bg-white border-t flex gap-2">
        <Input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="What is the deadline mentioned?" 
          className="flex-1"
        />
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}