import React, { useState } from 'react';
import { Search, Trash2, CalendarDays, Clock, XCircle, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import { Reservation } from '../types';
import { RESTAURANT_INFO } from '../data';

export default function ReservationList() {
  const [searchName, setSearchName] = useState<string>('');
  const [phoneInput, setPhoneInput] = useState<string>('');
  const [bookings, setBookings] = useState<Reservation[]>([]);
  const [searched, setSearched] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  // Phone auto formatter helper
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/[^0-9]/g, '');
    let formattedVal = '';

    if (rawVal.length < 4) {
      formattedVal = rawVal;
    } else if (rawVal.length < 7) {
      formattedVal = `${rawVal.slice(0, 3)}-${rawVal.slice(3)}`;
    } else if (rawVal.length < 11) {
      formattedVal = `${rawVal.slice(0, 3)}-${rawVal.slice(3, 6)}-${rawVal.slice(6)}`;
    } else {
      formattedVal = `${rawVal.slice(0, 3)}-${rawVal.slice(3, 7)}-${rawVal.slice(7, 11)}`;
    }
    setPhoneInput(formattedVal);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchName.trim()) {
      alert('성함을 입력해 주세요.');
      return;
    }
    if (!phoneInput || phoneInput.length < 10) {
      alert('올바른 연락처 번호를 입력해 주세요.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const storedBookingsStr = localStorage.getItem('godamjeong_bookings');
      const allBookings: Reservation[] = storedBookingsStr ? JSON.parse(storedBookingsStr) : [];
      
      const matched = allBookings.filter(
        b => b.name.trim().toLowerCase() === searchName.trim().toLowerCase() && 
             b.phone.replace(/[^0-9]/g, '') === phoneInput.replace(/[^0-9]/g, '')
      );
      
      matched.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      setBookings(matched);
      setSearched(true);
      setLoading(false);
    }, 600);
  };

  const handleCancelBooking = (id: string) => {
    if (!window.confirm('정말로 이 예약을 취소하시겠습니까?\n취소 후 동일 시간대 예약은 조기 마감될 수 있습니다.')) {
      return;
    }

    const storedBookingsStr = localStorage.getItem('godamjeong_bookings');
    if (storedBookingsStr) {
      const allBookings: Reservation[] = JSON.parse(storedBookingsStr);
      
      const updatedAll = allBookings.map(b => {
        if (b.id === id) {
          return { ...b, status: 'cancelled' as const };
        }
        return b;
      });

      localStorage.setItem('godamjeong_bookings', JSON.stringify(updatedAll));

      setBookings(prev => 
        prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b)
      );
      
      alert('예약이 성공적으로 취소 처리되었습니다.\n환불이나 부가 변경사항은 고담정 매장(051-525-0802)으로 연락 주시면 대단히 감사하겠습니다.');
    }
  };

  const tableTypeLabels = {
    general: '메인 홀 안락석',
    window: '채광 좋은 창가석',
    room: '아늑한 한옥 룸',
    group: '대형 단체석 전용존'
  };

  return (
    <section id="bookings" className="py-24 bg-[#FAF9F6] border-b border-black/5 font-sans">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C7B6D] font-bold block">
            VERIFY APPOINTMENTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight leading-tight">
            실시간 예약 내역 <span className="italic font-serif text-[#8C7B6D]">조회 및 관리</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#8C7B6D]/30 mx-auto my-3" />
          <p className="text-[#8C7B6D] text-xs sm:text-sm leading-relaxed">
            테이블 예약 시 기재해 주신 예약자 성함과 휴대폰 연락처를 기반으로 승인 상태를 실시간으로 확인하거나 예약을 안전하게 변경 취소하실 수 있습니다.
          </p>
        </div>

        {/* Search Form Card - Styled with sharp borders */}
        <div className="bg-[#F7F4F0] border border-black/5 p-6 sm:p-8 max-w-2xl mx-auto mb-12 rounded-none">
          <form onSubmit={handleSearch} className="space-y-4 sm:space-y-0 sm:flex sm:gap-4 items-end">
            <div className="flex-1 space-y-1.5">
              <label className="text-[9px] font-bold text-[#8C7B6D] uppercase tracking-wider block">예약자 성함</label>
              <input
                type="text"
                required
                placeholder="성함 입력"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/10 rounded-none text-xs focus:outline-none focus:border-[#8C7B6D]"
              />
            </div>
            <div className="flex-1 space-y-1.5">
              <label className="text-[9px] font-bold text-[#8C7B6D] uppercase tracking-wider block">연락처 전화번호</label>
              <input
                type="tel"
                required
                placeholder="010-0000-0000"
                value={phoneInput}
                onChange={handlePhoneChange}
                className="w-full px-4 py-3 bg-white border border-black/10 rounded-none text-xs focus:outline-none focus:border-[#8C7B6D] font-sans"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#333] text-white font-bold text-[10px] uppercase tracking-widest px-6 py-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#8C7B6D]" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5 text-amber-200" />
                  Search Reservation
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Render Area */}
        {searched && (
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-[10px] font-bold text-[#8C7B6D] uppercase tracking-widest border-b border-black/5 pb-2">
              조회 결과 ({bookings.length}건)
            </h3>

            {bookings.length === 0 ? (
              /* No matching bookings */
              <div className="text-center py-12 px-6 bg-[#F7F4F0] border border-black/5 rounded-none">
                <AlertCircle className="w-8 h-8 text-[#8C7B6D] mx-auto mb-3" />
                <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">예약 내역을 찾을 수 없습니다.</h4>
                <p className="text-xs text-stone-500 max-w-sm mx-auto mt-2 leading-relaxed font-sans">
                  입력하신 예약 성함과 휴대전화 번호를 다시 한 번 자세히 검토해 주십시오. 혹은 간편 실시간 테마 예약을 먼저 진행해 보세요.
                </p>
              </div>
            ) : (
              /* Display bookings list */
              <div className="space-y-6">
                {bookings.map((booking) => {
                  const isCancelled = booking.status === 'cancelled';
                  return (
                    <div
                      key={booking.id}
                      className={`p-6 border rounded-none transition-all ${
                        isCancelled
                          ? 'bg-[#F7F4F0]/50 border-black/5 opacity-50'
                          : 'bg-white border-black/5 shadow-sm'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-black/5 pb-4 mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono text-stone-400">ID: {booking.id}</span>
                            {isCancelled ? (
                              <span className="bg-stone-200 text-stone-600 text-[9px] font-bold px-2 py-0.5 rounded-none flex items-center gap-1 uppercase tracking-wider">
                                <XCircle className="w-3 h-3 text-stone-500" /> Cancelled
                              </span>
                            ) : (
                              <span className="bg-[#1A1A1A] text-white text-[9px] font-bold px-2.5 py-0.5 rounded-none flex items-center gap-1 uppercase tracking-wider">
                                <CheckCircle className="w-3 h-3 text-[#8C7B6D]" /> Confirmed
                              </span>
                            )}
                          </div>
                          <h4 className="font-serif text-base font-bold text-[#1A1A1A]">
                            {booking.name} 고객님 예약 ({booking.guests}명)
                          </h4>
                        </div>
                        
                        {/* Cancel CTA */}
                        {!isCancelled && (
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(booking.id)}
                            className="text-stone-500 hover:text-red-700 hover:bg-red-50 text-[10px] font-bold uppercase tracking-wider px-3 py-2 border border-black/5 rounded-none transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-stone-400" />
                            Cancel booking
                          </button>
                        )}
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-xs text-stone-600">
                        <div>
                          <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold mb-1">Date</span>
                          <span className="font-semibold text-[#1A1A1A] flex items-center gap-1.5 font-sans">
                            <CalendarDays className="w-3.5 h-3.5 text-[#8C7B6D]" /> {booking.date}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold mb-1">Time</span>
                          <span className="font-semibold text-[#1A1A1A] flex items-center gap-1.5 font-sans">
                            <Clock className="w-3.5 h-3.5 text-[#8C7B6D]" /> {booking.time}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold mb-1">Seating zone</span>
                          <span className="font-semibold text-[#1A1A1A]">
                            {tableTypeLabels[booking.tableType]}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold mb-1">Registered Phone</span>
                          <span className="font-semibold text-[#1A1A1A] font-sans">
                            {booking.phone}
                          </span>
                        </div>
                      </div>

                      {/* Request Memo */}
                      {booking.notes && (
                        <div className="mt-4 bg-[#FAF9F6] border border-black/5 p-4 text-xs text-stone-500 leading-relaxed italic rounded-none">
                          요청사항: "{booking.notes}"
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
