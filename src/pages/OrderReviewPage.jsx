import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import ProductCard from '../components/ProductCard'
import OrderTimeline from '../components/OrderTimeline'
import ReviewsPanel from '../components/ReviewsPanel'

export default function OrderReviewPage({ onNavigate, cartCount, onAddToCart }) {
    const [tracked, setTracked] = useState(false)

    // Hardcoded order details — would normally come from backend
    const trackingNumber = '7351079248'
    const customerName = 'Atul Chaudhary'
    const shippingAddress = 'L 39 , L Block, Shastri Nagar , Meerut'
    const pinCode = '250004'

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
                
                {/* Placeholder for mobile menu toggle in future */}
                <div className="md:hidden"></div>

                {/* Sidebar — only on md+ */}
                <div className="hidden md:block">
                    <Sidebar onNavigate={onNavigate} active="orders" cartCount={cartCount} />
                </div>

                <main className="space-y-6">
                    
                    {/* Tracking info */}
                    <section className="bg-white border rounded-lg p-4">
                        <div className="text-sm text-gray-700">
                            Order can be tracked by {trackingNumber} — Tracking link is shared via SMS
                        </div>
                    </section>

                    {/* Order + actions */}
                    <section className="bg-white border rounded-lg p-4">
                        <div className="flex items-start justify-between gap-6">
                            <div className="flex-1 space-y-4">
                                
                                <ProductCard />

                                <OrderTimeline tracked={tracked} />

                                {/* Action buttons */}
                                <div className="flex gap-3">
                                    <button
                                        className="rounded-md border px-3 py-2 text-sm"
                                        onClick={() => setTracked(true)}
                                    >
                                        Track your Order
                                    </button>
                                    <button className="rounded-md border px-3 py-2 text-sm">
                                        Write a review
                                    </button>
                                    <button
                                        className="rounded-md border px-3 py-2 text-sm"
                                        onClick={() => onAddToCart && onAddToCart()}
                                    >
                                        Buy Again
                                    </button>
                                </div>

                                {/* Shipping info */}
                                <div className="mt-6">
                                    <h4 className="font-semibold mb-1">Shipping Address</h4>
                                    <div className="text-sm text-gray-700">
                                        {customerName}, {shippingAddress} — {trackingNumber} — {pinCode}
                                    </div>
                                </div>
                            </div>

                            {/* Reviews panel on desktop */}
                            <div className="hidden lg:block">
                                <ReviewsPanel />
                            </div>
                        </div>
                    </section>

                    {/* Reviews panel for mobile */}
                    <div className="lg:hidden">
                        <ReviewsPanel />
                    </div>
                </main>
            </div>
        </div>
    )
}
