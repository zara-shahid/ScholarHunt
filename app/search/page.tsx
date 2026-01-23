'use client';

import { useState, useEffect } from 'react';
import { Scholarship, FilterState } from '@/lib/types';
import ScholarshipCard from '@/components/ScholarshipCard';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import { Loader2 } from 'lucide-react';

export default function SearchPage() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [filteredScholarships, setFilteredScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    minAmount: 0,
    maxAmount: 999999,
    deadline: ''
  });
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchScholarships();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, scholarships]);

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/scholarships');
      const data = await response.json();
      
      const userProfile = localStorage.getItem('userProfile');
      
      if (userProfile) {
        setAiLoading(true);
        
        // Get real AI scores for first 50 scholarships
        const scholarshipsWithRealAI = await Promise.all(
          data.scholarships.slice(0, 50).map(async (scholarship: Scholarship) => {
            try {
              const aiResponse = await fetch('/api/ai-match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ scholarship, userProfile })
              });
              const { matchScore } = await aiResponse.json();
              return { ...scholarship, aiMatchScore: matchScore, aiVerified: true };
            } catch {
              return { ...scholarship, aiVerified: false };
            }
          })
        );
        
        // Smart estimated scores for remaining scholarships
        const profile = JSON.parse(userProfile);
        const remaining = data.scholarships.slice(50).map((s: Scholarship) => {
          // Category matching logic
          const majorLower = profile.major.toLowerCase();
          const categoryLower = s.category.toLowerCase();
          
          let baseScore = 50;
          
          // Check for keyword matches
          if (categoryLower.includes(majorLower) || majorLower.includes(categoryLower)) {
            baseScore = 75;
          }
          
          // GPA bonus
          if (profile.gpa && parseFloat(profile.gpa) >= 3.5) {
            baseScore += 5;
          }
          
          // Add variance
          const variance = Math.floor(Math.random() * 15);
          const finalScore = Math.min(95, baseScore + variance);
          
          return { ...s, aiMatchScore: finalScore, aiVerified: false };
        });
        
        setScholarships([...scholarshipsWithRealAI, ...remaining]);
        setAiLoading(false);
      } else {
        setScholarships(data.scholarships);
      }
      
      const uniqueCategories: string[] = Array.from(new Set(data.scholarships.map((s: Scholarship) => s.category)));
      setCategories(uniqueCategories);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      setLoading(false);
      setAiLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...scholarships];

    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.eligibility.some(e => e.toLowerCase().includes(query))
      );
    }

    if (filters.category) {
      filtered = filtered.filter(s => s.category === filters.category);
    }

    filtered = filtered.filter(s => {
      const amount = parseInt(s.amount.replace(/[$,]/g, ''));
      return amount >= filters.minAmount && amount <= filters.maxAmount;
    });

    if (filters.deadline) {
      const daysLimit = parseInt(filters.deadline);
      const today = new Date();
      filtered = filtered.filter(s => {
        const deadline = new Date(s.deadline);
        const diffTime = deadline.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= daysLimit && diffDays >= 0;
      });
    }

    setFilteredScholarships(filtered);
  };

  const handleSearch = () => {
    setFilters({ ...filters, search: searchQuery });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
            Find Your Perfect Scholarship
          </h1>
          <p className="text-lg text-gray-600">
            Search through <span className="font-bold text-orange-600">180+ scholarships</span> worth over <span className="font-bold text-orange-600">$2.5M</span>
          </p>
          
          {aiLoading && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm font-semibold">AI analyzing your matches...</span>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              categories={categories}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 p-4 mb-6">
              <p className="text-lg font-bold text-gray-800">
                Found <span className="text-orange-600">{filteredScholarships.length}</span> scholarships
              </p>
            </div>

            {loading && (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-12 h-12 text-orange-600 animate-spin" />
              </div>
            )}

            {!loading && filteredScholarships.length === 0 && (
              <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 p-12 text-center">
                <p className="text-2xl font-bold text-gray-800 mb-2">No scholarships found</p>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            )}

            {!loading && filteredScholarships.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredScholarships.map((scholarship) => (
                  <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}