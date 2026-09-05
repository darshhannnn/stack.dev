import { useState } from 'react'
import type { StartupCategory } from '../techStackData'
import { getMockReviews, type CommunityReview } from '../lib/stackEngine'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`text-xs ${s <= rating ? 'text-amber-400' : 'text-slate-700'}`}>&#9733;</span>
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: CommunityReview }) {
  const [upvoted, setUpvoted] = useState(false)
  const [votes, setVotes] = useState(review.upvotes)

  function handleUpvote() {
    if (!upvoted) {
      setUpvoted(true)
      setVotes(votes + 1)
    } else {
      setUpvoted(false)
      setVotes(votes - 1)
    }
  }

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-[9px] font-bold text-white">{review.author[0]}</div>
            <div>
              <span className="text-xs font-semibold text-slate-100">{review.author}</span>
              <span className="ml-2 text-[10px] text-slate-600">{review.date}</span>
            </div>
          </div>
          <div className="mt-1"><StarRating rating={review.rating} /></div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{review.text}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {review.tags.map((t) => (
              <span key={t} className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">#{t}</span>
            ))}
          </div>
        </div>
        <div className="text-center">
          <button
            type="button"
            onClick={handleUpvote}
            className={`flex flex-col items-center gap-0.5 rounded-lg border px-2 py-1.5 text-[10px] transition-all ${
              upvoted ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200' : 'border-slate-800/80 bg-slate-950/40 text-slate-400 hover:border-slate-700'
            }`}
          >
            <span className="text-sm">&#9650;</span>
            <span className="font-mono">{votes}</span>
          </button>
          <div className="mt-1 text-[9px] text-slate-600">{review.replies} replies</div>
        </div>
      </div>
    </div>
  )
}

export function CommunityReviews({ category }: { category: StartupCategory }) {
  const reviews = getMockReviews(category)
  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0'

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="glass rounded-xl p-4 flex items-center gap-4">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-slate-100">{avgRating}</div>
          <StarRating rating={Math.round(Number(avgRating))} />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-100">{reviews.length} Reviews</div>
          <div className="text-xs text-slate-400">From founders who used stack.dev</div>
        </div>
      </div>

      {/* Reviews */}
      <div className="space-y-3">
        {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
      </div>

      {/* Submit CTA */}
      <div className="glass rounded-xl p-4 text-center">
        <p className="text-xs text-slate-400">Used stack.dev? Share your experience!</p>
        <button type="button" className="mt-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-1.5 text-xs text-indigo-200 transition hover:bg-indigo-500/20">Write a Review</button>
      </div>
    </div>
  )
}
