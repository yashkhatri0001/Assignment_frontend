import React from 'react'

// Quick product card — showing title, author, price, etc.
export default function ProductCard() {
    // Eventually this could accept props instead of hardcoding
    const productTitle = '1EQ Grammar Complete Revision Book (English Medium)'
    const author = 'By JT & 1EQ'
    const price = 386 // INR
    const language = 'English'
    const qty = 1

    return (
        <div className="flex items-center justify-between gap-4">
            {/* Left section: product info */}
            <div className="flex-1 order-1">
                <h3 className="text-sm font-semibold text-gray-900">
                    {productTitle}
                </h3>
                <div className="text-xs text-gray-500">{author}</div>

                {/* Pricing & other details */}
                <div className="mt-2 flex items-center gap-4 text-sm">
                    <span className="font-semibold">₹{price}</span>
                    <span className="text-gray-500">Language: {language}</span>
                    <span className="text-gray-500">Qty: {qty}</span>
                </div>
            </div>

            {/* Right section: book category placeholder */}
            <div 
                className="order-2 h-20 w-20 rounded bg-fuchsia-600 text-white grid place-content-center 
                           text-[10px] font-semibold leading-tight text-center px-1"
            >
                SSC ENGLISH
                <br />
                GRAMMAR
                <br />
                COMPLETED
                <br />
                REVISION
            </div>
        </div>
    )
}
