
'use client';

import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Search scholarships... (e.g., 'engineering', 'women in tech')"
        className="w-full px-6 py-4 pr-32 text-lg text-gray-800 rounded-xl border-2 border-gray-300 focus:border-orange-500 focus:outline-none shadow-lg"
      />
      <button
        onClick={onSearch}
        className="absolute right-2 top-2 px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all flex items-center gap-2"
      >
        <Search className="w-4 h-4" />
        Search
      </button>
    </div>
  );
}