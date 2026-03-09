import { NextResponse } from 'next/server';

// Square Orders API endpoint — not yet configured
// When Square is set up, this route will:
// 1. Receive the cart payload (items + quantities)
// 2. Create a Square Order via the Square Orders API
// 3. Return a Square payment link for checkout
export async function POST() {
  return NextResponse.json(
    { error: 'Online ordering coming soon. Please call us at +1 (469) 563-6311 to place your order.' },
    { status: 501 }
  );
}
