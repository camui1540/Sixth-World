'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { format } from 'date-fns';
import { Send, TerminalSquare } from 'lucide-react';

type Message = {
  id: string;
  created_at: string;
  username: string;
  content: string;
};

export default function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [username, setUsername] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check if credentials exist
  const hasCredentials = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  useEffect(() => {
    // Generate a default temporary username
    setUsername(`Guest_${Math.floor(Math.random() * 1000)}`);

    if (!hasCredentials || !supabase) return;

    fetchMessages();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('public:messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload: any) => {
        setMessages((current) => [...current, payload.new as Message]);
      })
      .subscribe((status: any) => {
        if (status === 'SUBSCRIBED') {
          setIsConnected(true);
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [hasCredentials]);

  useEffect(() => {
    // Scroll to bottom when messages update
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const fetchMessages = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (data) {
      setMessages(data.reverse());
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !hasCredentials || !supabase) return;

    const messageText = newMessage;
    setNewMessage(''); // optimistic clear

    const { error } = await supabase
      .from('messages')
      .insert([{ username, content: messageText }]);

    if (error) {
      console.error('Error sending message:', error);
      // Revert if error
      setNewMessage(messageText);
    }
  };

  if (!hasCredentials) {
    return (
      <div className="bg-[#bcbcbc] h-64 p-4 flex flex-col items-center justify-center text-black border border-zinc-700">
        <TerminalSquare className="w-8 h-8 mb-2 opacity-50" />
        <h3 className="text-sm font-bold uppercase mb-1">Cbox Offline</h3>
        <p className="text-xs text-center">Supabase keys missing. Check instructions to enable real-time chat.</p>
      </div>
    );
  }

  return (
    <div className="h-80 flex flex-col bg-[#0a0a0a] border border-teal-900 overflow-hidden font-mono text-[11px]">
      <div className="bg-teal-950 border-b border-teal-900 text-teal-400 p-1 flex justify-between items-center text-[10px]">
        <span>:: LIVE LINK ::</span>
        {isConnected ? (
          <span className="text-emerald-400">● ONLINE</span>
        ) : (
          <span className="text-amber-400 animate-pulse">○ CONNECTING</span>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-thin scrollbar-thumb-teal-900 scrollbar-track-black">
        {messages.length === 0 ? (
          <div className="text-zinc-600 italic text-center mt-4">Empty channel...</div>
        ) : (
          (() => {
            let lastDateStr = '';
            return messages.map((msg) => {
              const dateObj = new Date(msg.created_at);
              const dateStr = format(dateObj, 'yyyy-MM-dd');
              const showDate = dateStr !== lastDateStr;
              lastDateStr = dateStr;

              return (
                <div key={msg.id} className="break-words leading-tight">
                  {showDate && (
                    <div className="text-center text-teal-700 font-bold my-2 pt-2 border-t border-teal-900/50">
                      {dateStr}
                    </div>
                  )}
                  <div className="mb-1">
                    <span className="text-zinc-500">[{format(dateObj, 'HH:mm')}]</span>{' '}
                    <span className="text-teal-500 font-bold hover:underline cursor-pointer">{msg.username}:</span>{' '}
                    <span className="text-gray-300">{msg.content}</span>
                  </div>
                </div>
              );
            });
          })()
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-2 border-t border-teal-900 bg-[#050505]">
        <div className="flex items-center space-x-2 mb-2">
          <label className="text-zinc-500 uppercase">ID: </label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="bg-transparent border-b border-teal-900 text-teal-400 w-full focus:outline-none focus:border-teal-500 py-0.5"
            maxLength={16}
          />
        </div>
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type message..."
            className="flex-1 bg-black border border-teal-900 text-gray-300 px-2 py-1 focus:outline-none focus:border-teal-500 focus:bg-[#111]"
            maxLength={255}
          />
          <button 
            type="submit" 
            disabled={!newMessage.trim()}
            className="bg-teal-900 text-teal-100 px-3 hover:bg-teal-700 disabled:opacity-50 transition-colors flex items-center justify-center"
          >
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
}
