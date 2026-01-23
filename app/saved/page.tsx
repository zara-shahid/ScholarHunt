'use client';

import { useState, useEffect } from 'react';
import { Scholarship } from '@/lib/types';
import ScholarshipCard from '@/components/ScholarshipCard';

export default function SavedPage() {
  const [savedScholarships, setSavedScholarships] = useState<Scholarship[]>([]);
  const [allScholarships, setAllScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      const response = await fetch('/api/scholarships');
      const data = await response.json();
      setAllScholarships(data.scholarships);
      
      const savedIds = localStorage.getItem('savedScholarships');
      if (savedIds) {
        const ids = JSON.parse(savedIds);
        const saved = data.scholarships.filter((s: Scholarship) => ids.includes(s.id));
        setSavedScholarships(saved);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const totalAmount = savedScholarships.reduce((sum, s) => {
    return sum + parseInt(s.amount.replace(/[$,]/g, ''));
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
            Your Saved Scholarships
          </h1>
          <p className="text-lg text-gray-600">
            Track the opportunities you want to apply for
          </p>
        </div>

        {savedScholarships.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-orange-200">
              <div className="text-4xl font-black text-orange-600 mb-2">
                {savedScholarships.length}
              </div>
              <div className="text-gray-600 font-semibold">Saved Scholarships</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-green-200">
              <div className="text-4xl font-black text-green-600 mb-2">
                ${(totalAmount / 1000).toFixed(0)}K
              </div>
              <div className="text-gray-600 font-semibold">Total Value</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-purple-200">
              <div className="text-4xl font-black text-purple-600 mb-2">
                {new Set(savedScholarships.map(s => s.category)).size}
              </div>
              <div className="text-gray-600 font-semibold">Categories</div>
            </div>
          </div>
        )}

        {loading && (
          <div className="text-center py-20">
            <div className="text-2xl font-bold text-gray-600">Loading...</div>
          </div>
        )}

        {!loading && savedScholarships.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 p-12 text-center">
            <div className="text-6xl mb-4">📌</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Saved Scholarships Yet</h2>
            <p className="text-lg text-gray-600 mb-6">
              Start browsing scholarships and click the SAVE button to track opportunities you want to apply for.
            </p>
            <a
              href="/search"
              className="inline-block px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
            >
              Browse Scholarships
            </a>
          </div>
        )}

        {!loading && savedScholarships.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Your Saved Opportunities
              </h2>
              <button
                onClick={() => {
                  if (confirm('Clear all saved scholarships?')) {
                    localStorage.removeItem('savedScholarships');
                    setSavedScholarships([]);
                  }
                }}
                className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition"
              >
                Clear All
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {savedScholarships.map((scholarship) => (
                <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}