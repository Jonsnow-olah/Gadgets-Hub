// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { creem } from '../../../../lib/creem';

export async function POST(request: NextRequest) {
  try {
    const { productId } = await request.json();
    
    const checkout = await creem.checkouts.create({
      productId,
      successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    });
    
    return NextResponse.json({ 
      checkoutUrl: checkout.checkoutUrl 
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout' },
      { status: 500 }
    );
  }
}