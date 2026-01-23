'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    major: '',
    gpa: '',
    year: '',
    interests: '',
    ethnicity: '',
    gender: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    alert('Profile saved! AI matching is now enabled.');
    router.push('/search');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            AI Match Profile
          </h1>
          <p className="text-lg text-gray-600">
            Tell us about yourself to get personalized AI match scores
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-2xl border-2 border-purple-200 p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Major / Field of Study
              </label>
              <input
                type="text"
                value={profile.major}
                onChange={(e) => setProfile({ ...profile, major: e.target.value })}
                placeholder="e.g., Computer Science, Business, Nursing"
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  GPA
                </label>
                <input
                  type="text"
                  value={profile.gpa}
                  onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                  placeholder="e.g., 3.5"
                  className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Year
                </label>
                <select
                  value={profile.year}
                  onChange={(e) => setProfile({ ...profile, year: e.target.value })}
                  className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                >
                  <option value="">Select</option>
                  <option value="Freshman">Freshman</option>
                  <option value="Sophomore">Sophomore</option>
                  <option value="Junior">Junior</option>
                  <option value="Senior">Senior</option>
                  <option value="Graduate">Graduate</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Interests & Activities
              </label>
              <textarea
                value={profile.interests}
                onChange={(e) => setProfile({ ...profile, interests: e.target.value })}
                placeholder="e.g., Robotics, Volunteer work, Sports"
                rows={3}
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Ethnicity (Optional)
                </label>
                <input
                  type="text"
                  value={profile.ethnicity}
                  onChange={(e) => setProfile({ ...profile, ethnicity: e.target.value })}
                  className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Gender (Optional)
                </label>
                <input
                  type="text"
                  value={profile.gender}
                  onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  className="w-full px-4 py-3 text-gray-900 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black text-lg rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
            >
              SAVE PROFILE & ENABLE AI MATCHING
            </button>
          </div>
        </div>

        <div className="mt-8 bg-purple-100 rounded-xl p-6 border-2 border-purple-300">
          <h3 className="font-bold text-purple-900 mb-2">How AI Matching Works:</h3>
          <ul className="text-purple-800 space-y-2 text-sm">
            <li>✓ Gemini AI analyzes your profile against each scholarship</li>
            <li>✓ Match scores appear on scholarship cards (0-100%)</li>
            <li>✓ Higher scores mean better fit for your profile</li>
            <li>✓ Your data stays private in your browser</li>
          </ul>
        </div>
      </div>
    </div>
  );
}