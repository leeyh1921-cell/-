import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, MapPin, CalendarCheck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onOpenReservation: () => void;
}

export default function Navbar({ activeSection, onSectionChange, onOpenReservation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', name: '홈' },
    { id: 'about', name: '소개' },
    { id: 'menu', name: '메뉴안내' },
    { id: 'reviews', name: '고객후기' },
    { id: 'location', name: '오시는길' },
    { id: 'bookings', name: '예약확인' },
  ];

  const handleItemClick = (id: string) => {
    onSectionChange(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F4F0]/95 backdrop-blur-md shadow-sm border-b border-black/5 py-4'
          : 'bg-[#F7F4F0]/80 backdrop-blur-sm border-b border-black/5 py-5'
      }`}
    >
      {/* Top Banner (Desktop Only) */}
      {!scrolled && (
        <div className="hidden lg:flex justify-between items-center max-w-7xl mx-auto px-12 pb-3 mb-3 border-b border-black/5 text-[10px] text-[#8C7B6D] font-sans uppercase tracking-[0.2em]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#8C7B6D]" /> {RESTAURANT_INFO.address}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#8C7B6D]" /> {RESTAURANT_INFO.operatingHours} ({RESTAURANT_INFO.closedDays})
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold text-[#1A1A1A]">
              <Phone className="w-3 h-3 text-[#8C7B6D]" /> {RESTAURANT_INFO.phone}
            </span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => handleItemClick('hero')}
            className="flex flex-col cursor-pointer select-none"
          >
            <span className="font-serif text-2xl font-semibold tracking-tighter text-[#1A1A1A] flex items-center">
              고담<span className="font-light text-stone-400">정</span>
              <span className="font-sans font-light tracking-[0.15em] text-[10px] text-[#8C7B6D] border-l border-black/10 pl-3 ml-3 uppercase hidden sm:inline-block">
                어탕 & 메밀막국수
              </span>
            </span>
            <span className="text-[9px] text-[#8C7B6D] tracking-[0.2em] uppercase font-sans mt-1.5 hidden sm:block">
              {RESTAURANT_INFO.slogan}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleItemClick(item.id)}
                    className={`text-[11px] uppercase tracking-[0.2em] font-sans transition-all py-1.5 font-semibold ${
                      activeSection === item.id
                        ? 'text-[#8C7B6D] underline underline-offset-[8px] decoration-2'
                        : 'text-[#1A1A1A] hover:opacity-50'
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={onOpenReservation}
              className="bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] uppercase tracking-[0.25em] font-sans px-7 py-3.5 rounded-none font-bold transition-all cursor-pointer"
            >
              Book Your Table
            </button>
          </nav>

          {/* Mobile Menu Trigger & CTA */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={onOpenReservation}
              className="bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] uppercase tracking-[0.2em] font-sans px-4 py-2 rounded-none font-bold"
            >
              Book
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-[#1A1A1A] hover:opacity-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar/Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-black/5 py-6 px-6 absolute top-full left-0 right-0 shadow-lg animate-fade-in font-sans">
          <ul className="space-y-4 mb-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full text-left py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#F7F4F0] text-[#8C7B6D] border-l-2 border-[#8C7B6D] pl-3'
                      : 'text-[#1A1A1A] hover:bg-stone-100'
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-black/5 flex flex-col gap-3 text-[10px] text-[#8C7B6D] uppercase tracking-widest">
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5" /> {RESTAURANT_INFO.phone}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> {RESTAURANT_INFO.address}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
