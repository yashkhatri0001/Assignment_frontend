import React, { useState } from 'react'

// Single horizontal bar for showing rating distribution
function RatingBar({ label, value }) {
    // value is percentage (0-100), not star count
    const barWidth = `${value}%` // feels clearer than inline calc

    return (
        <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="w-6">{label}</span>
            <div className="h-2 flex-1 rounded bg-gray-200 overflow-hidden">
                <div 
                    className="h-full bg-amber-400"
                    style={{ width: barWidth }}
                />
            </div>
            {/* Divide by 10 to fake star count scale, maybe change later */}
            <span className="w-6 text-right">{Math.round(value / 10)}</span>
        </div>
    )
}

// Each individual review block
function ReviewItem() {
    const [expanded, setExpanded] = useState(false)
    
    // Placeholder until we get actual review data
    const reviewer = 'Brooklyn Simmons'
    const reviewDate = '11th Jan'
    const textSnippet = 
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Integer euismod lacus luctus magna.'

    return (
        <div className="flex gap-3 py-4 border-b">
            {/* Could swap with actual avatar */}
            <div className="h-8 w-8 rounded-full bg-gray-200" />
            
            <div className="flex-1">
                <div className="text-xs text-gray-500">
                    {reviewer} • {reviewDate}
                </div>
                
                {/* Review text — clamp unless expanded */}
                <p
                    className={[
                        'text-sm mt-1',
                        expanded 
                            ? 'text-blue-800' 
                            : 'text-gray-700 line-clamp-2',
                    ].join(' ')}
                >
                    {textSnippet}
                </p>

                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                    <button className="hover:text-gray-700">Like 3</button>
                    <button className="hover:text-gray-700">Reply</button>
                    {!expanded && (
                        <button
                            className="font-semibold text-blue-800"
                            onClick={() => setExpanded(true)}
                        >
                            Read More
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default function ReviewsPanel() {
    // Might eventually get these numbers from an API call
    const averageRating = 4.3
    const totalReviews = 41
    const recommendedPct = 89
    const ratingsBreakdown = [
        { stars: '5★', pct: 60 },
        { stars: '4★', pct: 30 },
        { stars: '3★', pct: 20 },
        { stars: '2★', pct: 10 },
        { stars: '1★', pct: 10 },
    ]

    return (
        <aside className="w-full lg:w-80 xl:w-96 border rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between">
                <div>
                    <div className="text-3xl font-bold">{averageRating}</div>
                    <div className="text-xs text-gray-500">
                        {totalReviews} reviews
                    </div>
                </div>
                <div className="text-right text-sm">
                    <div className="font-semibold">{recommendedPct}%</div>
                    <div className="text-xs text-gray-500">Recommended</div>
                </div>
            </div>

            {/* Rating bars */}
            <div className="mt-4 space-y-2">
                {ratingsBreakdown.map((row, i) => (
                    <RatingBar key={i} label={row.stars} value={row.pct} />
                ))}
            </div>

            {/* Review list */}
            <div className="mt-6 space-y-0">
                <ReviewItem />
                <ReviewItem />
                <ReviewItem />
            </div>
        </aside>
    )
}
