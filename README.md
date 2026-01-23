# 🔥 SCHOLARHUNT - AI Scholarship Aggregator

**LAVAPUNK 2026 Hackathon Submission**

> Stop Searching. Start Finding.

## 🎯 The Problem

Students waste **40+ hours** searching for scholarships across fragmented websites. Most miss deadlines and never find opportunities they qualify for.

## 💡 The Solution

ScholarHunt is an **AI-powered scholarship aggregator** that:
- Aggregates opportunities from 5+ sources automatically
- Uses **Gemini AI** to provide personalized match scores
- Features a **Deadline War Room** for military-grade deadline tracking
- Saves students time while maximizing scholarship opportunities

## 🚀 Features

### 1. 🤖 AI Match Scoring (Gemini API)
- Analyzes your profile against each scholarship
- Provides 0-100% match scores
- First 50 scholarships use real-time Gemini AI
- Smart category-aware estimation for remaining scholarships

### 2. ⚔️ Deadline War Room
- Military-style command center interface
- Color-coded urgency levels (Critical/Warning/Safe)
- Live countdown timers
- Auto-prioritization by amount × urgency

### 3. 🔍 Smart Search & Filters
- Real-time search across 180+ scholarships
- Filter by category, amount, deadline
- Bookmark scholarships for later
- Track total value of saved opportunities

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **AI:** Google Gemini Pro API
- **Automation:** GitHub Actions (scraping pipeline)
- **Deployment:** Vercel
- **Data:** Python BeautifulSoup4, JSON storage

## 📊 Impact

- **180 scholarships** aggregated from 5+ sources
- **$2.5M+** in total scholarship value
- **40 hours** saved per student
- **Real-time updates** via automated scraping

## 🎥 Demo

**Live Site:** [scholarhunt.vercel.app](https://scholarhunt-alpha.vercel.app/)

**Video Demo:** [Link to your demo video]

## 🏗️ Architecture
```
┌─────────────────────────────────────────────────┐
│  Python Scraper (GitHub Actions)                │
│  ↓ Every 6 hours                                │
│  scholarships.json                              │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  Next.js API Routes                             │
│  • /api/scholarships (serve data)               │
│  • /api/ai-match (Gemini integration)           │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  Frontend (Next.js + React)                     │
│  • Search & Filter                              │
│  • AI Profile Setup                             │
│  • Deadline War Room                            │
│  • Saved Scholarships                           │
└─────────────────────────────────────────────────┘
```

## 🚀 Setup & Installation
```bash
# Clone the repository
git clone https://github.com/zara-shahid/ScholarHunt.git
cd scholarhunt

# Install dependencies
npm install
pip install -r scraper/requirements.txt

# Create .env.local
echo "GEMINI_API_KEY=your_key_here" > .env.local

# Run scraper
cd scraper
python scraper.py

# Start development server
cd ..
npm run dev
```

## 🎯 Future Enhancements

- [ ] Email/SMS deadline reminders
- [ ] Application progress tracker
- [ ] Essay writing AI assistant
- [ ] Direct scholarship applications
- [ ] Mobile app (React Native)
- [ ] Integration with more scholarship sources
- [ ] PostgreSQL database for scaling
- [ ] User accounts & authentication

## 👥 Team

**Solo Developer:** Zara

## 📜 License

MIT License - Built for LAVAPUNK 2026 Hackathon

## 🙏 Acknowledgments

- Google Gemini AI for intelligent matching
- LAVAPUNK organizers for the amazing hackathon
- Scholarship platforms for publicly available data

---

**Built with 🔥 in 24 hours for LAVAPUNK 2026**
