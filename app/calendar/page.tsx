'use client';

import { useState, useEffect } from 'react';
import { Scholarship } from '@/lib/types';
import { getDaysUntilDeadline, getUrgencyLevel } from '@/lib/utils';
import { div } from 'framer-motion/m';

export default function CalendarPage() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      const response = await fetch('/api/scholarships');
      const data = await response.json();
      
      const sorted = data.scholarships.sort((a: Scholarship, b: Scholarship) => {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      });
      
      setScholarships(sorted);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      setLoading(false);
    }
  };

  const critical = scholarships.filter(s => getUrgencyLevel(getDaysUntilDeadline(s.deadline)) === 'critical');
  const warning = scholarships.filter(s => getUrgencyLevel(getDaysUntilDeadline(s.deadline)) === 'warning');
  const safe = scholarships.filter(s => getUrgencyLevel(getDaysUntilDeadline(s.deadline)) === 'safe');

  const criticalAmount = critical.reduce((sum, s) => {
    return sum + parseInt(s.amount.replace(/[$,]/g, ''));
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-orange-900 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white">
            DEADLINE WAR ROOM
          </h1>
          <p className="text-xl text-orange-200">
            Mission Control for Scholarship Deadlines
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-red-600 rounded-xl p-6 text-center border-4 border-red-400 shadow-2xl animate-pulse">
            <div className="text-5xl font-black text-white mb-2">{critical.length}</div>
            <div className="text-white font-bold">CRITICAL</div>
            <div className="text-red-200 text-sm">Less than 7 days</div>
          </div>

          <div className="bg-yellow-600 rounded-xl p-6 text-center border-4 border-yellow-400 shadow-2xl">
            <div className="text-5xl font-black text-white mb-2">{warning.length}</div>
            <div className="text-white font-bold">WARNING</div>
            <div className="text-yellow-200 text-sm">7-30 days</div>
          </div>

          <div className="bg-green-600 rounded-xl p-6 text-center border-4 border-green-400 shadow-2xl">
            <div className="text-5xl font-black text-white mb-2">{safe.length}</div>
            <div className="text-white font-bold">SAFE</div>
            <div className="text-green-200 text-sm">30+ days</div>
          </div>

          <div className="bg-purple-600 rounded-xl p-6 text-center border-4 border-purple-400 shadow-2xl">
            <div className="text-3xl font-black text-white mb-2">${(criticalAmount / 1000).toFixed(0)}K</div>
            <div className="text-white font-bold">AT RISK</div>
            <div className="text-purple-200 text-sm">Critical deadlines</div>
          </div>
        </div>

        {critical.length > 0 && (
          <div className="mb-8">
            <div className="bg-red-600 rounded-t-xl p-4 border-4 border-red-400">
              <h2 className="text-2xl font-black text-white">CRITICAL - APPLY NOW!</h2>
            </div>
            <div className="bg-white rounded-b-xl p-6 border-4 border-red-400 border-t-0">
              <div className="space-y-4">
                {critical.map((scholarship) => (
                  <DeadlineCard key={scholarship.id} scholarship={scholarship} urgency="critical" />
                ))}
              </div>
            </div>
          </div>
        )}

        {warning.length > 0 && (
          <div className="mb-8">
            <div className="bg-yellow-600 rounded-t-xl p-4 border-4 border-yellow-400">
              <h2 className="text-2xl font-black text-white">WARNING - PLAN YOUR APPLICATION</h2>
            </div>
            <div className="bg-white rounded-b-xl p-6 border-4 border-yellow-400 border-t-0">
              <div className="space-y-4">
                {warning.slice(0, 10).map((scholarship) => (
                  <DeadlineCard key={scholarship.id} scholarship={scholarship} urgency="warning" />
                ))}
              </div>
            </div>
          </div>
        )}

        {safe.length > 0 && (
          <div className="mb-8">
            <div className="bg-green-600 rounded-t-xl p-4 border-4 border-green-400">
              <h2 className="text-2xl font-black text-white">SAFE - YOU HAVE TIME</h2>
            </div>
            <div className="bg-white rounded-b-xl p-6 border-4 border-green-400 border-t-0">
              <div className="text-gray-600 text-center py-4">
                Showing {Math.min(safe.length, 5)} of {safe.length} scholarships with 30+ days remaining
              </div>
              <div className="space-y-4">
                {safe.slice(0, 5).map((scholarship) => (
                  <DeadlineCard key={scholarship.id} scholarship={scholarship} urgency="safe" />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DeadlineCard({ scholarship, urgency }: { scholarship: Scholarship; urgency: string }) {
  const daysUntil = getDaysUntilDeadline(scholarship.deadline);
  
  const urgencyStyles = {
    critical: 'bg-red-50 border-red-300 hover:border-red-500',
    warning: 'bg-yellow-50 border-yellow-300 hover:border-yellow-500',
    safe: 'bg-green-50 border-green-300 hover:border-green-500'
  };

  const countdownColors = {
    critical: 'text-red-600',
    warning: 'text-yellow-600',
    safe: 'text-green-600'
  };

  return (
    <div className={'border-2 rounded-lg p-4 transition-all ' + urgencyStyles[urgency as keyof typeof urgencyStyles]}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-1">{scholarship.title}</h3>
          <div className="flex gap-2 mb-2">
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold">
              {scholarship.category}
            </span>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
              {scholarship.amount}
            </span>
          </div>
        </div>
        <div className="text-right ml-4">
          <div className={'text-4xl font-black ' + countdownColors[urgency as keyof typeof countdownColors]}>
            {daysUntil}
          </div>
          <div className="text-sm font-bold text-gray-600">DAYS LEFT</div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <a
          href={scholarship.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center px-4 py-2 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition"
        >
          APPLY NOW
        </a>
        <button className="px-4 py-2 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition">
          REMIND ME
        </button>
      </div>
    </div>
  );
}