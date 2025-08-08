import React from 'react'
import Sidebar from '../components/Sidebar'
import sscImg from '../../images/ssc.png'
import cglImg from '../../images/cgl.png'
import jeeImg from '../../images/jee.png'

// Simple card for showing a book — could be made generic later
function BookCard({ title, subtitle, price, img, onBuy }) {
    return (
        <div className="border rounded-lg bg-white overflow-hidden flex flex-col">
            {/* Product image */}
            <img 
                src={img} 
                alt={title} 
                className="h-40 w-full object-cover" 
            />

            {/* Book details */}
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500 mt-1">{subtitle}</p>

                {/* Price + Buy button */}
                <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold">₹{price}</span>
                    <button 
                        className="text-sm rounded-md border px-3 py-1.5"
                        onClick={onBuy}
                    >
                        Buy
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function BooksPage({ onNavigate, onAddToCart, cartCount }) {
    // Could later be fetched from an API instead of hardcoded
    const booksList = [
        { title: 'SSC PYQ', subtitle: 'Previous Year Questions', price: 399, img: sscImg },
        { title: 'CGL Guide', subtitle: 'Complete Guide', price: 449, img: cglImg },
        { title: 'JEE Mains PYQ', subtitle: '2015-2024', price: 499, img: jeeImg },
    ]

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
                
                {/* Sidebar — hidden on mobile */}
                <div className="hidden md:block">
                    <Sidebar 
                        onNavigate={onNavigate} 
                        active="books" 
                        cartCount={cartCount} 
                    />
                </div>

                <main className="space-y-6">
                    {/* Page header */}
                    <section className="bg-white border rounded-lg p-4">
                        <h2 className="text-lg font-semibold">Books</h2>
                        <p className="text-sm text-gray-600">
                            Browse practice question papers and revision books
                        </p>
                    </section>

                    {/* Books grid */}
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {booksList.map((book, idx) => (
                            <BookCard 
                                key={idx} 
                                {...book} 
                                onBuy={onAddToCart} 
                            />
                        ))}
                    </section>

                    {/* Just here for spacing tweak — remove later */}
                    <div className="hidden" />
                </main>
            </div>
        </div>
    )
}
