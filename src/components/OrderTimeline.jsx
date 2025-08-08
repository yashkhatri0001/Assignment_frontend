import React from 'react'

// Little circle thing for the timeline — highlight if active
function TimelineDot({ active, shift = false }) {
    // Decided to just join classes manually, could probably use clsx but meh
    const dotClasses = [
        'h-3 w-3 rounded-full border-2',
        shift ? 'ml-3' : '',
        active 
            ? 'bg-indigo-600 border-indigo-600' 
            : 'bg-white border-gray-300',
    ].join(' ')

    return (
        <span className={dotClasses} />
    )
}

export default function OrderTimeline({ tracked = false }) {
    // Dates are just placeholders — in real app this would come from API
    const steps = [
        { date: '01 June 2025', label: 'Ordered', active: true },
        { date: '02 June 2025', label: 'Shipped', active: true },
        { date: '05 June 2025', label: 'Out for Delivery', active: true },
        { date: '05 June 2025', label: 'Delivered', active: true },
    ]

    // Might tweak animation later, not fully happy with it yet
    const progressStyle = {
        transform: tracked ? 'scaleY(1)' : 'scaleY(0)',
    }

    return (
        <div className="relative">
            {/* Progress line — only visible when 'tracked' is true */}
            <div
                className="absolute left-[calc(80px+12px)] top-2 bottom-2 w-[2px] bg-indigo-600 origin-top transition-transform duration-700"
                style={progressStyle}
            />

            {/* Timeline items grid — date in first col, info in second */}
            <div className="grid grid-cols-[80px_1fr] gap-y-6 items-start">
                {steps.map((step, idx) => {
                    // Side note: index is fine here since order won't change
                    return (
                        <React.Fragment key={idx}>
                            <div className="text-xs text-gray-500">
                                {step.date}
                            </div>
                            <div className="flex items-center gap-3">
                                <TimelineDot active={step.active} shift={tracked} />
                                <div className="text-sm text-gray-700">{step.label}</div>
                            </div>
                        </React.Fragment>
                    )
                })}
            </div>
        </div>
    )
}
