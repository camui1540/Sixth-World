'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchWidget() {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // In a real Wikidot implementation, this would redirect to:
    // window.location.href = `http://your-wiki.wikidot.com/search:site/q/${encodeURIComponent(query)}`;
    alert(`This will redirect to Wikidot search: /search:site/q/${query}\n\nSince this is an external widget, you can use this form to jump into your forum's native search.`);
  };

  return (
    <div className="border border-red-900 bg-[#110000] p-3 w-full group focus-within:border-cyan-500 focus-within:bg-[#001111] transition-colors relative">
      <div className="absolute -top-2 left-2 text-[10px] text-red-500 bg-black px-1 group-focus-within:text-cyan-500 font-mono transition-colors">
        SYS.SEARCH
      </div>
      
      <form onSubmit={handleSearch} className="flex relative mt-1">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SEARCH FORUM..."
          className="w-full bg-transparent text-red-400 placeholder-red-900 text-xs font-mono border-b border-red-900 focus:outline-none focus:border-cyan-500 focus:text-cyan-400 group-focus-within:placeholder-cyan-900 py-1"
        />
        <button 
          type="submit" 
          className="absolute right-0 top-1 text-red-500 hover:text-red-300 group-focus-within:text-cyan-500 group-focus-within:hover:text-cyan-300 transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
