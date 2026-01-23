'use client';

import { FilterState } from '@/lib/types';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  categories: string[];
}

export default function FilterPanel({ filters, onChange, categories }: FilterPanelProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 p-6">
      <h3 className="text-lg font-bold mb-4 text-gray-800">Filters</h3>
      
      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          className="w-full px-4 py-2 text-gray-800 rounded-lg border-2 border-gray-300 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Amount Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Minimum Amount
        </label>
        <select
          value={filters.minAmount}
          onChange={(e) => onChange({ ...filters, minAmount: parseInt(e.target.value) })}
          className="w-full px-4 py-2 text-gray-800 rounded-lg border-2 border-gray-300 focus:border-orange-500 focus:outline-none"
        >
          <option value="0">Any Amount</option>
          <option value="500">$500+</option>
          <option value="1000">$1,000+</option>
          <option value="2500">$2,500+</option>
          <option value="5000">$5,000+</option>
          <option value="10000">$10,000+</option>
        </select>
      </div>

      {/* Deadline Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Deadline
        </label>
        <select
          value={filters.deadline}
          onChange={(e) => onChange({ ...filters, deadline: e.target.value })}
          className="w-full px-4 py-2 text-gray-800 rounded-lg border-2 border-gray-300 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Deadlines</option>
          <option value="7">Next 7 days</option>
          <option value="30">Next 30 days</option>
          <option value="60">Next 60 days</option>
          <option value="90">Next 90 days</option>
        </select>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => onChange({
          search: '',
          category: '',
          minAmount: 0,
          maxAmount: 999999,
          deadline: ''
        })}
        className="w-full px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}