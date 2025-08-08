import React from 'react'

// A single clickable item in the sidebar
function SidebarItem({ label, onClick, active, badge }) {
    // Decide classes upfront (makes it easier if I need to tweak)
    const itemClasses = [
        'flex items-center justify-between px-4 py-2 text-sm rounded-md cursor-pointer select-none',
        active 
            ? 'bg-indigo-50 text-indigo-700' 
            : 'text-gray-700 hover:bg-gray-100',
    ].join(' ')

    return (
        <li onClick={onClick} className={itemClasses}>
            <span className="flex items-center gap-2">
                {/* Dot icon — probably should match active state later */}
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                {label}
            </span>
            {badge !== undefined && (
                <span className="text-xs rounded-full bg-gray-200 px-2 py-0.5">
                    {badge}
                </span>
            )}
        </li>
    )
}

export default function Sidebar({ onNavigate, active = 'orders', cartCount = 0 }) {
    // Could be dynamic config later
    const menuItems = [
        { label: 'Study Group', key: 'orders' },
        { label: 'BOOKS', key: 'books' },
        { label: 'Study Tools', key: 'tools' },
        { label: 'Cart', key: 'cart', badge: cartCount },
    ]

    return (
        <aside className="h-screen sticky top-0 w-56 border-r bg-white hidden md:flex md:flex-col">
            {/* Top header / logo area */}
            <div className="flex items-center gap-2 px-4 h-14 border-b">
                <img src="/logo.svg" alt="1PQ" className="h-6 w-auto" />
                {/* Might add app name text later */}
            </div>

            {/* Menu list */}
            <nav className="p-3">
                <ul className="space-y-1">
                    {menuItems.map((item) => (
                        <SidebarItem
                            key={item.key}
                            label={item.label}
                            badge={item.badge}
                            active={active === item.key}
                            // Note: not all clicks do anything yet
                            onClick={() => {
                                if (onNavigate) onNavigate(item.key)
                            }}
                        />
                    ))}
                </ul>
            </nav>
        </aside>
    )
}
