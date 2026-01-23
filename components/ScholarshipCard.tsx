'use client';

import { Scholarship } from '@/lib/types';
import { getDaysUntilDeadline, getUrgencyLevel } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

export default function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const daysUntil = getDaysUntilDeadline(scholarship.deadline);
  const urgency = getUrgencyLevel(daysUntil);

  useEffect(() => {
    const saved = localStorage.getItem('savedScholarships');
    if (saved) {
      const savedIds = JSON.parse(saved);
      setIsSaved(savedIds.includes(scholarship.id));
    }
  }, [scholarship.id]);

  const toggleSave = () => {
    const saved = localStorage.getItem('savedScholarships');
    let savedIds = saved ? JSON.parse(saved) : [];
    
    if (isSaved) {
      savedIds = savedIds.filter((id: string) => id !== scholarship.id);
    } else {
      savedIds.push(scholarship.id);
    }
    
    localStorage.setItem('savedScholarships', JSON.stringify(savedIds));
    setIsSaved(!isSaved);
  };

  const urgencyColors = {
    critical: 'bg-red-100 text-red-700 border-red-300',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    safe: 'bg-green-100 text-green-700 border-green-300'
  };

  const urgencyLabels = {
    critical: 'URGENT: ' + daysUntil + ' days left',
    warning: 'Soon: ' + daysUntil + ' days left',
    safe: daysUntil + ' days left'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 hover:border-orange-400 transition-all p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800 flex-1">
          {scholarship.title}
        </h3>
        <button
          onClick={toggleSave}
          className="px-3 py-1 rounded-lg text-sm font-semibold ml-2"
          style={{ 
            backgroundColor: isSaved ? '#fed7aa' : '#f3f4f6',
            color: isSaved ? '#ea580c' : '#6b7280'
          }}
        >
          {isSaved ? '★ Saved' : '☆ Save'}
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
          {scholarship.category}
        </span>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
          {scholarship.source}
        </span>
      </div>

      <p className="text-gray-600 mb-4">
        {scholarship.description}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="text-2xl font-black text-green-600">{scholarship.amount}</div>
          <div className="text-xs text-gray-600">Award Amount</div>
        </div>
        
        <div className={'text-center p-3 rounded-lg border-2 ' + urgencyColors[urgency]}>
          <div className="text-sm font-bold">{urgencyLabels[urgency]}</div>
          <div className="text-xs">Deadline</div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-500 mb-2">ELIGIBILITY</p>
        <div className="flex flex-wrap gap-2">
          {scholarship.eligibility.slice(0, 3).map((req, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
              {req}
            </span>
          ))}
          {scholarship.eligibility.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
              +{scholarship.eligibility.length - 3} more
            </span>
          )}
        </div>
      </div>
      {scholarship.aiMatchScore && (
        <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-purple-700">AI Match Score</span>
              {scholarship.aiVerified && (
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded font-bold">VERIFIED</span>
              )}
            </div>
            <span className="text-2xl font-black text-purple-600">{scholarship.aiMatchScore}%</span>
          </div>
          <div className="w-full bg-purple-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
              style={{ width: scholarship.aiMatchScore + '%' }}
            />
          </div>
        </div>
      )}
      <a
        href={scholarship.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
      >
        Apply Now →
      </a>
    </div>
  );
}