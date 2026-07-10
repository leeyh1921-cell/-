import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewSection() {
  return (
    <section id="reviews" className="py-24 bg-[#FAF9F6] border-b border-black/5 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C7B6D] font-bold block">
            GUEST TESTIMONIALS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight leading-tight">
            손님들이 남겨주신 <span className="italic font-serif text-[#8C7B6D]">진솔한 한 그릇</span>의 기억
          </h2>
          <div className="w-12 h-[1px] bg-[#8C7B6D]/30 mx-auto my-3" />
          <p className="text-[#8C7B6D] text-xs sm:text-sm leading-relaxed">
            협찬이나 광고 없이 오롯이 고담정 맛에 반해 다녀가신 로컬 단골분들과 실제 방문 블로거들이 네이버 지도에 직접 기재해주신 정성 가득한 생생 후기입니다.
          </p>
        </div>

        {/* Reviews Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-black/5 p-6 sm:p-8 hover:shadow-[0_15px_30px_rgba(0,0,0,0.02)] transition-all flex flex-col justify-between"
              id={`review-card-${review.id}`}
            >
              <div className="space-y-4">
                {/* Rating stars & Date */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#8C7B6D] stroke-[#8C7B6D]" />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-400 font-semibold font-sans tracking-wider">{review.date}</span>
                </div>

                {/* Content */}
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] leading-snug">
                  "{review.title}"
                </h3>
                <p className="text-stone-500 text-xs sm:text-sm leading-relaxed font-sans">
                  {review.content}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-black/5 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-none bg-[#F7F4F0] text-[#8C7B6D] flex items-center justify-center font-bold font-serif border border-black/5 shrink-0">
                    {review.author.slice(0, 1)}
                  </div>
                  <div>
                    <span className="font-bold text-[#1A1A1A] block">{review.author}</span>
                    <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold">Local Verified Patron</span>
                  </div>
                </div>
                
                {/* Platform Badge */}
                <span className="bg-[#1A1A1A] text-white font-sans font-bold text-[9px] px-3 py-1 uppercase tracking-widest">
                  Naver Certified
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Local Highlight Stats */}
        <div className="mt-16 bg-white border border-black/5 p-8 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center font-sans">
          <div className="space-y-1 py-2 sm:border-r border-black/5">
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block">4.92 / 5.0</span>
            <span className="text-[10px] font-bold text-[#8C7B6D] uppercase tracking-widest block">Naver Place Rating</span>
          </div>
          <div className="space-y-1 py-2 sm:border-r border-black/5">
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block">1,200+</span>
            <span className="text-[10px] font-bold text-[#8C7B6D] uppercase tracking-widest block">Cumulated Guest Log</span>
          </div>
          <div className="space-y-1 py-2">
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block">100%</span>
            <span className="text-[10px] font-bold text-[#8C7B6D] uppercase tracking-widest block">Natural Raw Fish Broth</span>
          </div>
        </div>

      </div>
    </section>
  );
}
