import React, { useState } from 'react';
import { Sparkles, Heart, Eye, X, BookOpen } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', name: '전체메뉴' },
    { id: 'eotang', name: '어탕 보양요리' },
    { id: 'makguksu', name: '자가제면 막국수' },
    { id: 'side', name: '한방수육 & 곁들임' },
    { id: 'seasonal', name: '계절 계절특선' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('ko-KR') + '원';
  };

  const getEatingGuide = (item: MenuItem) => {
    if (item.category === 'eotang') {
      return {
        title: '어탕 보양식 맛있게 드시는 명인의 비법',
        steps: [
          '첫 한 모금은 본연의 육수 깊고 칼칼한 맛을 먼저 음미해 보세요.',
          '테이블에 마련된 산초가루(제피가루)나 들깨가루를 개인 취향껏 살짝 뿌려 감칠맛을 깊게 합니다.',
          '부드러운 소면사리나 쫄깃한 손수제비를 먼저 건져 정갈한 깍두기와 함께 곁들이세요.',
          '면을 모두 드신 후, 함께 드리는 따뜻한 밥을 남은 육수에 촉촉하게 말아 드시면 완벽한 보양이 완성됩니다.'
        ]
      };
    } else if (item.category === 'makguksu') {
      return {
        title: '메밀 막국수 최고의 고소함을 만끽하는 비법',
        steps: [
          '육수나 양념장을 섞기 전, 메밀면만 먼저 살짝 씹으며 은은한 메밀 향을 깊게 만끽하세요.',
          '비빔막국수는 가위로 자르지 않고 드셔야 특유의 툭툭 끊기는 쫄깃함을 그대로 느낄 수 있습니다.',
          '들기름막국수는 비비지 마시고 위에서부터 숟가락으로 떠 올리듯 그대로 퍼서 풍미를 느껴보세요.',
          '노릇하게 구운 전통 메밀전이나 야들야들한 한방 맛보기 수육에 면을 싸 드시는 조합을 추천해 드립니다.'
        ]
      };
    } else {
      return {
        title: '보양 수육 & 사이드 최고의 식사 매칭',
        steps: [
          '가장 먼저 촉촉한 한방 수육 고기 한 점을 새우젓에만 살짝 찍어 담백한 본연의 맛을 느껴봅니다.',
          '그 다음 아삭한 수제 보쌈무김치와 마늘을 상추에 가득 싸서 푸짐하게 즐기세요.',
          '시원하고 깔끔한 메밀 비빔막국수 면발 위에 수육 고기를 감싸서 고명처럼 곁들이시면 더욱 환상적입니다.'
        ]
      };
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#F7F4F0] border-b border-black/5 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C7B6D] font-bold block">
            CHEF'S CURATED SELECTION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1A1A1A] tracking-tight leading-tight">
            건강과 정성을 담은 <span className="italic font-serif text-[#8C7B6D]">차림표</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#8C7B6D]/30 mx-auto my-3" />
          <p className="text-[#8C7B6D] text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            자연산 잡어로 진하게 달여낸 명품 보양 어탕식과 자가 조리 방식으로 은은한 향을 살린 수제 메밀막국수, 한방 약재로 삶아낸 야들야들한 수육을 소개합니다.
          </p>
        </div>

        {/* Categories Tab Bar - Minimalist Line design */}
        <div className="flex flex-wrap justify-center items-center gap-x-8 sm:gap-x-12 gap-y-4 border-b border-black/5 pb-6 mb-12 max-w-4xl mx-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`text-[11px] uppercase tracking-[0.25em] font-bold pb-2 transition-all duration-300 cursor-pointer ${
                selectedCategory === category.id
                  ? 'text-[#1A1A1A] border-b-2 border-[#8C7B6D]'
                  : 'text-stone-400 hover:text-[#1A1A1A]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Favorite Indicators Panel if Favorites exist */}
        {favorites.length > 0 && (
          <div className="max-w-4xl mx-auto mb-8 px-6 py-4 bg-[#FAF9F6] border border-black/5 flex items-center justify-between text-xs text-stone-700">
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4 fill-[#8C7B6D] stroke-[#8C7B6D]" />
              <span>관심 차림 <strong>{favorites.length}개</strong> 보관 중 — 예약 문의 시 요청사항에 기재해 주시면 정갈하게 준비하겠습니다.</span>
            </span>
            <button 
              onClick={() => setFavorites([])}
              className="text-[9px] uppercase tracking-wider bg-[#1A1A1A] text-white px-3 py-1.5 font-bold transition-all hover:bg-[#333]"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Menu Items Grid - Asymmetrical clean list cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const isFavorite = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group bg-white border border-black/5 flex flex-col justify-between overflow-hidden cursor-pointer hover:shadow-[0_15px_30px_rgba(0,0,0,0.03)] hover:border-black/10 transition-all duration-500"
                id={`menu-item-${item.id}`}
              >
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden bg-[#E8E4DF]">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Overlays */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1 z-10">
                    {item.isBest && (
                      <span className="bg-[#1A1A1A] text-white text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest">
                        Best 명작
                      </span>
                    )}
                    {item.isPopular && (
                      <span className="bg-[#8C7B6D] text-white text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest">
                        인기
                      </span>
                    )}
                  </div>

                  {/* Favorite Toggle Button */}
                  <button
                    onClick={(e) => toggleFavorite(item.id, e)}
                    className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 hover:bg-white text-stone-500 hover:text-[#8C7B6D] shadow-sm transition-all"
                    aria-label="Add to favorites"
                  >
                    <Heart
                      className={`w-4 h-4 transition-all ${
                        isFavorite ? 'fill-[#8C7B6D] stroke-[#8C7B6D]' : 'stroke-stone-700'
                      }`}
                    />
                  </button>

                  {/* Quick View Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/25 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <span className="flex items-center gap-2 bg-[#FAF9F6] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 border border-black/5 shadow-md">
                      <Eye className="w-3.5 h-3.5 text-[#8C7B6D]" />
                      비법 가이드 보기
                    </span>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {item.tags?.map((tag, index) => (
                        <span key={index} className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-wider bg-[#F7F4F0] px-2 py-0.5">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#1A1A1A] group-hover:text-[#8C7B6D] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-stone-500 text-xs leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-black/5">
                    <span className="text-base font-bold font-sans text-[#1A1A1A] group-hover:text-[#8C7B6D] transition-colors">
                      {formatPrice(item.price)}
                    </span>
                    <span className="text-[10px] text-[#8C7B6D] font-bold uppercase tracking-widest flex items-center gap-1.5 hover:text-[#1A1A1A] transition-colors">
                      <BookOpen className="w-3.5 h-3.5" />
                      Recipe Guide
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner - Kitchen Guarantee (Stylized as museum placard) */}
        <div className="mt-20 p-8 sm:p-10 bg-[#FAF9F6] border border-black/5 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 font-sans">
          <div className="flex items-start gap-5">
            <div className="p-3 bg-[#F7F4F0] text-[#8C7B6D] border border-black/5 mt-1 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">고담정 명인 주방 안심 철칙</h4>
              <p className="text-stone-500 text-xs leading-relaxed">
                고담정의 육수는 인공 감미료를 엄격히 배제하고, 자연산 잡어와 천연 약재만을 고집하여 직접 정성껏 우려냅니다. 메밀국수 역시 정량 제분한 메밀 고유의 향긋한 풍미를 100% 온전히 보존하여 속 편한 웰빙의 정수를 전해드립니다.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center bg-white px-6 py-5 border border-black/5 shrink-0 text-center space-y-1 w-full md:w-auto">
            <span className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-widest">Welfare & Safety</span>
            <span className="text-sm font-serif font-bold text-[#1A1A1A]">최우수 등급 안심식당</span>
            <span className="text-[9px] text-stone-400 font-bold uppercase">부산 금정구 공식 지정</span>
          </div>
        </div>

      </div>

      {/* Item Detail & Eating Manual Modal */}
      {selectedItem && (() => {
        const guide = getEatingGuide(selectedItem);
        const isFavorite = favorites.includes(selectedItem.id);
        return (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in">
            <div 
              className="bg-[#FAF9F6] max-w-2xl w-full overflow-hidden shadow-2xl relative my-8 animate-scale-up border border-black/5 max-h-[90vh] flex flex-col rounded-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2.5 bg-black text-white hover:bg-[#333] transition-colors shadow-md cursor-pointer rounded-none"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable Container */}
              <div className="overflow-y-auto flex-1">
                {/* Hero Banner inside Modal */}
                <div className="relative h-64 bg-[#E8E4DF]">
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                    <div className="space-y-1.5">
                      <span className="inline-block bg-[#8C7B6D] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                        {selectedItem.category === 'eotang' ? '어탕 보양요리' : selectedItem.category === 'makguksu' ? '자가제면 막국수' : '수육 및 곁들임'}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white leading-tight">
                        {selectedItem.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-8 space-y-8">
                  {/* Price and Action row */}
                  <div className="flex justify-between items-center pb-5 border-b border-black/5">
                    <div>
                      <span className="text-[10px] text-[#8C7B6D] uppercase tracking-widest block font-bold mb-0.5">Price</span>
                      <span className="text-2xl font-bold text-[#1A1A1A] font-sans">{formatPrice(selectedItem.price)}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        toggleFavorite(selectedItem.id, e);
                      }}
                      className={`flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-widest font-bold transition-all border ${
                        isFavorite 
                          ? 'bg-[#F7F4F0] text-[#8C7B6D] border-[#8C7B6D]' 
                          : 'bg-[#1A1A1A] text-white border-transparent hover:bg-[#333]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#8C7B6D] stroke-[#8C7B6D]' : 'stroke-white'}`} />
                      {isFavorite ? 'Saved' : 'Save Item'}
                    </button>
                  </div>

                  {/* Narrative description */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-[#8C7B6D] font-bold uppercase tracking-widest">Story & Details</h4>
                    <div className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans bg-white p-5 border border-black/5 space-y-3">
                      <p>{selectedItem.description}</p>
                      {selectedItem.category === 'eotang' && (
                        <span className="block text-xs text-[#8C7B6D] font-semibold bg-[#F7F4F0] p-3 border-l-2 border-[#8C7B6D]">
                          💡 자연산 민물고기는 풍부한 비타민A와 고단백 아미노산을 함유하고 있어, 감기 예방과 체력 기력 복구에 탁월한 천연 종합 보양 강장제입니다.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Eating manual guide */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] text-[#1A1A1A] font-bold uppercase tracking-widest flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#8C7B6D]" />
                      {guide.title}
                    </h4>
                    <div className="bg-[#FAF9F6] border border-black/5 p-6 space-y-4">
                      {guide.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 text-xs sm:text-sm text-stone-700 items-start">
                          <span className="w-5 h-5 bg-[#1A1A1A] text-white flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed font-sans text-stone-600">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="p-5 bg-[#F7F4F0] border-t border-black/5 flex justify-end">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 cursor-pointer"
                >
                  Close Manual
                </button>
              </div>
            </div>
          </div>
        );
      })()}

    </section>
  );
}
