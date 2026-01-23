import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { scholarship, userProfile } = await request.json();
    
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const prompt = `You are a scholarship matching expert. Analyze this scholarship and user profile, then provide a match score from 0-100.

Scholarship:
Title: ${scholarship.title}
Amount: ${scholarship.amount}
Category: ${scholarship.category}
Eligibility: ${scholarship.eligibility.join(', ')}
Description: ${scholarship.description}

User Profile:
${userProfile}

Provide ONLY a number between 0-100 representing the match percentage. No explanation, just the number.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      }
    );

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0]) {
      return NextResponse.json({ matchScore: 75 });
    }

    const text = data.candidates[0].content.parts[0].text;
    const score = parseInt(text.trim());
    
    const matchScore = isNaN(score) ? 75 : Math.min(100, Math.max(0, score));
    
    return NextResponse.json({ matchScore });
    
  } catch (error) {
    console.error('AI Match Error:', error);
    return NextResponse.json({ matchScore: 75 });
  }
}