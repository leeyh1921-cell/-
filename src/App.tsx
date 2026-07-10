import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import ReviewSection from './components/ReviewSection';
import MapWidget from './components/MapWidget';
import ReservationForm from './components/ReservationForm';
import ReservationList from './components/ReservationList';
import { RESTAURANT_INFO, IMAGES } from './data';
import { Reservation } from './types';
import { Award, Compass, Heart, MapPin, CalendarCheck, Sparkles, CheckCircle2, Star, Clock, Phone, ArrowUp, CheckCircle, Flame, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [recentBooking, setRecentBooking] = useState<Reservation | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);

  useEffect(() => {
    // Scroll monitoring for active section navigation & Back-to-Top trigger
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = ['hero', 'about', 'menu', 'reviews', 'location', 'bookings'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReservationSuccess = (reservation: Reservation) => {
    setRecentBooking(reservation);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 8000);
  };

  return (
    <div className="min-h-screen bg-[#F7F4F0] text-[#1A1A1A] selection:bg-[#E8E4DF] selection:text-[#1A1A1A] scroll-smooth flex flex-col font-sans">
      
      {/* Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenReservation={() => setIsReservationOpen(true)}
        onExploreMenu={() => {
          const el = document.getElementById('menu');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Success Notification Toast - Styled as sleek minimal box */}
      {showSuccessToast && recentBooking && (
        <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full bg-[#1A1A1A] text-white rounded-none shadow-2xl p-5 border border-black/5 animate-fade-in font-sans">
          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-none bg-white/5 text-[#8C7B6D] border border-white/10 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#8C7B6D]">Reservation Confirmed</h4>
              <p className="text-xs text-stone-300 leading-relaxed font-serif">
                <strong>{recentBooking.name} 고객님</strong>의 어탕 테이블 예약이 정상 접수되었으며 VIP 모바일 티켓이 정상 발권되었습니다. ({recentBooking.date} {recentBooking.time})
              </p>
              <button 
                onClick={() => {
                  const el = document.getElementById('bookings');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  setShowSuccessToast(false);
                }}
                className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-widest underline hover:text-white mt-1 block"
              >
                View reservation pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* About Section: Story of Godamjeong - Styled as premium gallery */}
      <section id="about" className="py-24 bg-white font-sans relative overflow-hidden border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-none overflow-hidden border border-black/5 p-2 bg-white h-64">
                  <img
                    src={IMAGES.storefront}
                    alt="고담정 외부 전경"
                    className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="bg-[#1A1A1A] text-white rounded-none p-6 border border-black/5 flex flex-col justify-between h-48">
                  <div className="p-1 rounded-none bg-white/5 text-[#8C7B6D] w-10 h-10 flex items-center justify-center border border-white/10 mb-2">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-sm font-light tracking-wide text-stone-100">안심 보양 명인집</h4>
                    <p className="text-[10px] text-[#D6D1CA] leading-relaxed">
                      매일 새벽 엄선해 직송받는 100% 자연산 잡어만을 사용해 건강한 보양 육수를 고집스럽게 끓여냅니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="bg-[#FAF9F6] text-[#1A1A1A] rounded-none p-6 border border-black/5 flex flex-col justify-between h-48">
                  <div className="p-1 rounded-none bg-[#1A1A1A]/5 text-[#8C7B6D] w-10 h-10 flex items-center justify-center border border-black/5 mb-2">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">속이 편안한 약선</h4>
                    <p className="text-[10px] text-stone-500 leading-relaxed">
                      인공 조미료를 배제하고 자연 잡어 자체의 구수함과 약초 향이 어우러져 노약자와 환우분들께도 적극 권장됩니다.
                    </p>
                  </div>
                </div>
                <div className="rounded-none overflow-hidden border border-black/5 p-2 bg-white h-64">
                  <img
                    src={IMAGES.interior}
                    alt="고담정 깔끔한 내부 실내"
                    className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C7B6D] font-bold block">
                OUR HERITAGE STORY
              </span>
              
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight text-[#1A1A1A] leading-tight">
                자연을 담은 정성 가득한 한 그릇,<br />
                <span className="italic font-serif text-[#8C7B6D]">서동의 보석</span> 같은 약선 명가
              </h2>

              <p className="text-stone-500 text-xs sm:text-sm leading-relaxed font-sans">
                {RESTAURANT_INFO.description}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-5 rounded-none bg-[#FAF9F6] border border-black/5 space-y-1.5">
                  <span className="text-[9px] text-[#8C7B6D] uppercase tracking-widest font-bold block">THE TRADITION</span>
                  <h4 className="text-xs font-bold text-[#1A1A1A]">어탕의 기원</h4>
                  <p className="text-[11px] text-stone-500 leading-relaxed">
                    민물고기를 푹 끓여 뼈와 가시를 완벽히 거른 뒤 국수와 수제비, 신선한 야채를 넣어 한소끔 끓여내는 향토 고유의 몸보신 가득한 웰빙 식사입니다.
                  </p>
                </div>
                <div className="p-5 rounded-none bg-[#FAF9F6] border border-black/5 space-y-1.5">
                  <span className="text-[9px] text-[#8C7B6D] uppercase tracking-widest font-bold block">PURE MEAL</span>
                  <h4 className="text-xs font-bold text-[#1A1A1A]">메밀면의 자부심</h4>
                  <p className="text-[11px] text-stone-500 leading-relaxed">
                    화학 밀가루 비중을 낮추고 전통 비율로 세심하게 반죽한 메밀면을 삶아 개운한 수제 동치미 육수 혹은 특제 양념장과 최상의 조화를 선물합니다.
                  </p>
                </div>
              </div>

              {/* Owner Quote Box */}
              <div className="border-l-2 border-[#8C7B6D] pl-6 py-2 italic text-xs text-stone-500 font-serif leading-relaxed mt-4">
                "어탕 한 그릇을 우릴 때마다 정성스런 약선 한 첩을 달이는 구도자의 심정을 담습니다. 내 소중한 가족이 마음 놓고 삼키지 못하는 음식은 결코 대접하지 않는다는 엄격한 원칙 하에 담백하고 깔끔하게 우려냅니다."
                <span className="block font-bold text-[#1A1A1A] mt-2 text-[10px] not-italic font-sans uppercase tracking-widest">— 고담정 오너 셰프 배상</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Menu Section */}
      <MenuSection />

      {/* Customer Review Section */}
      <ReviewSection />

      {/* Directions Map Section */}
      <MapWidget />

      {/* Reservation Management Section */}
      <ReservationList />

      {/* Footer Block */}
      <footer className="bg-[#1A1A1A] text-stone-300 py-16 px-6 border-t border-black/10 font-sans mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Col 1: About */}
          <div className="md:col-span-5 space-y-4 text-xs">
            <span className="font-serif text-lg font-light text-white tracking-widest flex items-center gap-2">
              GODAMJEONG <span className="text-[9px] font-sans font-bold text-[#8C7B6D] bg-white/5 border border-white/10 px-2 py-0.5 tracking-wider uppercase">Authentic Korean Dining</span>
            </span>
            <p className="leading-relaxed text-stone-400 text-xs">
              부산 금정구 서동의 안심 보양 명가 고담정입니다. 100% 천연 재료와 자연산 잡어를 정성껏 고아 만든 깊고 개운한 어탕과 메밀 향 가득한 시원한 막국수를 선사합니다. 부모님 모시기 훌륭한 속 편한 웰빙 한식 명소입니다.
            </p>
            <div className="pt-2">
              <span className="text-stone-500 text-[10px] font-mono">© 2026 고담정 어탕 & 메밀막국수. All rights reserved.</span>
            </div>
          </div>

          {/* Col 2: Info details */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white tracking-widest text-[10px] uppercase border-b border-white/5 pb-2">HOURS & LOCATION</h4>
            <ul className="space-y-3 text-stone-400">
              <li className="flex items-start gap-2 text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#8C7B6D] mt-0.5 shrink-0" />
                <span>{RESTAURANT_INFO.address} (1층)</span>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#8C7B6D] mt-0.5 shrink-0" />
                <span>예약 및 문의: <strong className="text-white font-mono">{RESTAURANT_INFO.phone}</strong></span>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-[#8C7B6D] mt-0.5 shrink-0" />
                <span>{RESTAURANT_INFO.operatingHours} ({RESTAURANT_INFO.closedDays})</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <h4 className="font-bold text-white tracking-widest text-[10px] uppercase border-b border-white/5 pb-2">RESERVATION PASS</h4>
            <p className="leading-relaxed text-stone-400">
              대기 없는 여유롭고 특별한 미식 경험을 위해 방문 전 본 사이트의 VIP 예약 패스 시스템을 통해 테이블 자리를 사전에 안심 지정하세요.
            </p>
            <button
              onClick={() => setIsReservationOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-[#FAF9F6] hover:bg-[#E8E4DF] text-[#1A1A1A] font-bold py-3 px-4 rounded-none shadow-sm transition-all cursor-pointer uppercase tracking-widest text-[9px]"
            >
              <CalendarCheck className="w-4 h-4 text-[#8C7B6D]" />
              Book Table Online
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center text-[9px] text-stone-500 gap-4">
          <p>
            * 본 가이드 포털은 공식 네이버 플레이스({`https://naver.me/FmfmCMSs`}) 및 구글 지도 등록정보를 기반으로 제작되었습니다.
          </p>
          <div className="flex gap-4">
            <a href="https://naver.me/FmfmCMSs" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Naver Place</a>
            <a href="https://maps.app.goo.gl/WiwMkSYnXNmTaVfT9" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Maps</a>
          </div>
        </div>
      </footer>

      {/* Floating Action Reservation Button (Mobile Only) */}
      <div className="fixed bottom-6 left-6 md:hidden z-30">
        <button
          onClick={() => setIsReservationOpen(true)}
          className="flex items-center gap-1.5 bg-[#1A1A1A] text-white font-bold text-[10px] uppercase tracking-widest px-4 py-3.5 rounded-none shadow-xl border border-white/10 cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 text-[#8C7B6D]" />
          Book Table
        </button>
      </div>

      {/* Back to Top Floating Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-30 p-3.5 rounded-none bg-white text-[#1A1A1A] hover:text-[#8C7B6D] shadow-xl border border-black/5 hover:scale-105 active:scale-95 transition-all cursor-pointer hidden md:block"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Reservation Wizard Modal */}
      {isReservationOpen && (
        <ReservationForm
          onClose={() => setIsReservationOpen(false)}
          onSuccess={handleReservationSuccess}
        />
      )}

    </div>
  );
}
