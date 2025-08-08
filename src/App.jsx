import React, { useEffect, useState } from 'react'
import OrderReviewPage from './pages/OrderReviewPage'
import BooksPage from './pages/BooksPage'

export default function App() {
    // Fake routing via hash in URL — just enough for this demo
    const [route, setRoute] = useState('orders')
    const [cartCount, setCartCount] = useState(0)

    useEffect(() => {
        // This little guy syncs the URL hash to our route state
        const applyFromHash = () => {
            const hash = window.location.hash.replace('#', '')

            // No fancy router, just a couple of hardcoded options
            if (hash === 'books') {
                setRoute('books')
            } else {
                setRoute('orders')
            }
        }

        applyFromHash() // run on mount
        window.addEventListener('hashchange', applyFromHash)

        // Cleanup on unmount — old habits die hard
        return () => window.removeEventListener('hashchange', applyFromHash)
    }, [])

    // Basic navigation function — could easily replace with react-router later
    const navigate = (to) => {
        window.location.hash = to
    }

    // Route handling — again, no router here, just a quick if check
    if (route === 'books') {
        return (
            <BooksPage
                onNavigate={navigate}
                onAddToCart={() => setCartCount((c) => c + 1)}
                cartCount={cartCount}
            />
        )
    }

    return (
        <OrderReviewPage
            onNavigate={navigate}
            cartCount={cartCount}
            onAddToCart={() => setCartCount((c) => c + 1)}
        />
    )
}
