// app/api/scholarships/route.ts
import { NextResponse } from 'next/server';
import scholarshipsData from '@/data/scholarships.json';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    const search = searchParams.get('search')?.toLowerCase() || '';
    const category = searchParams.get('category') || '';
    const minAmount = parseInt(searchParams.get('minAmount') || '0');
    const maxAmount = parseInt(searchParams.get('maxAmount') || '999999');
    
    let filtered = scholarshipsData.scholarships;
    
    // Search filter
    if (search) {
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(search) ||
        s.description.toLowerCase().includes(search) ||
        s.category.toLowerCase().includes(search) ||
        s.eligibility.some(e => e.toLowerCase().includes(search))
      );
    }
    
    // Category filter
    if (category && category !== 'all') {
      filtered = filtered.filter(s => s.category === category);
    }
    
    // Amount filter
    filtered = filtered.filter(s => {
      const amount = parseInt(s.amount.replace(/[$,]/g, ''));
      return amount >= minAmount && amount <= maxAmount;
    });
    
    // Sort by deadline (closest first)
    filtered.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
    
    return NextResponse.json({
      total: filtered.length,
      scholarships: filtered,
      lastUpdated: scholarshipsData.lastUpdated
    });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch scholarships' },
      { status: 500 }
    );
  }
}