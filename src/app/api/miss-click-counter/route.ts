import { kv } from '@vercel/kv';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Vercel KVのtotal_miss_clicksキーをアトミックにインクリメント
    const newCount = await kv.incr('total_miss_clicks');
    
    return NextResponse.json({ 
      success: true, 
      count: newCount 
    });
  } catch (error) {
    console.error('Error incrementing miss click counter:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update counter' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // 現在のカウント値を取得
    const count = await kv.get('total_miss_clicks') || 0;
    
    return NextResponse.json({ 
      success: true, 
      count: Number(count) 
    });
  } catch (error) {
    console.error('Error getting miss click counter:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get counter' },
      { status: 500 }
    );
  }
}
