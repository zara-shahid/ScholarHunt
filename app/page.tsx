// app/page.tsx
import Link from 'next/link';
import { Search, TrendingUp, Calendar, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full mb-6 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold">LAVAPUNK 2026 🔥</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
            SCHOLARHUNT
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Stop Searching. Start Finding.
          </p>
          
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-powered scholarship aggregator that saves you 40+ hours of manual searching. 
            <span className="font-semibold text-orange-600"> 180 opportunities</span> from 
            <span className="font-semibold text-orange-600"> 5+ sources</span>, updated automatically.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/search"
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
            >
              🔍 Find Scholarships
            </Link>
            
            <Link 
              href="/calendar"
              className="px-8 py-4 bg-white text-gray-800 font-bold rounded-lg border-2 border-gray-300 hover:border-orange-600 transition-all transform hover:scale-105 shadow-lg"
            >
              📅 Deadline War Room
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-orange-200">
              <div className="text-4xl font-black text-orange-600 mb-2">180+</div>
              <div className="text-gray-600 font-semibold">Scholarships</div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-red-200">
              <div className="text-4xl font-black text-red-600 mb-2">$2.5M+</div>
              <div className="text-gray-600 font-semibold">Total Awards</div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-pink-200">
              <div className="text-4xl font-black text-pink-600 mb-2">40hrs</div>
              <div className="text-gray-600 font-semibold">Time Saved</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-center mb-12 text-gray-800">
            The Beast Mode Features 🔥
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">AI Match Score</h3>
              <p className="text-gray-600">
                Gemini AI analyzes your profile and calculates match percentage for each scholarship.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Deadline War Room</h3>
              <p className="text-gray-600">
                Military-grade command center with countdown timers and auto-prioritization.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-200">
              <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Smart Alerts</h3>
              <p className="text-gray-600">
                Real-time notifications when new scholarships match your saved criteria.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-400 mb-2">BUILT WITH</p>
          <p className="text-lg font-bold">
            Next.js 14 • TypeScript • Python • Gemini AI • Vercel • GitHub Actions
          </p>
        </div>
      </div>
    </main>

  );
}