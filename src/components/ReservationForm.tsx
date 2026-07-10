import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, Ticket, ArrowLeft, ArrowRight, CalendarDays, Users, Utensils } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';
import { Reservation } from '../types';

interface ReservationFormProps {
  onClose: () => void;
  onSuccess: (reservation: Reservation) => void;
}

export default function ReservationForm({ onClose, onSuccess }: ReservationFormProps) {
  const [step, setStep] = useState<number>(1);
  
  // Form State
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [guests, setGuests] = useState<number>(2);
  const [tableType, setTableType] = useState<'general' | 'window' | 'room' | 'group'>('general');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  
  // List of available dates
  const [availableDates, setAvailableDates] = useState<{ dateString: string; label: string; weekday: string; isSunday: boolean }[]>([]);

  // Generated Ticket / Receipt
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    const dates = [];
    const weekdayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const today = new Date();

    for (let i = 0; i < 14; i++) {
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + i);

      const year = targetDate.getFullYear();
      const month = String(targetDate.getMonth() + 1).padStart(2, '0');
      const day = String(targetDate.getDate()).padStart(2, '0');
      const dateString = `${year}-${month}-${day}`;
      const dayOfWeek = targetDate.getDay();
      
      dates.push({
        dateString,
        label: `${targetDate.getMonth() + 1}/${targetDate.getDate()}`,
        weekday: weekdayNames[dayOfWeek],
        isSunday: dayOfWeek === 0,
      });
    }
    setAvailableDates(dates);

    const firstActive = dates.find(d => !d.isSunday);
    if (firstActive) {
      setDate(firstActive.dateString);
    }
  }, []);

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
    setPhone(formattedVal);
  };

  const getAvailableTimes = () => {
    return [
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
    ];
  };

  const handleNextStep = () => {
    if (step === 1 && (!date || !time)) {
      alert('예약 날짜와 시간을 선택해 주세요.');
      return;
    }
    if (step === 2 && (!guests || !tableType)) {
      alert('인원수와 좌석 타입을 지정해 주세요.');
      return;
    }
    if (step === 3) {
      if (!name.trim()) {
        alert('이름을 입력해 주세요.');
        return;
      }
      if (!phone || phone.length < 10) {
        alert('올바른 연락처 정보를 입력해 주세요.');
        return;
      }
      submitReservation();
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const submitReservation = () => {
    const reservationId = `GD-${date.replace(/-/g, '')}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const newReservation: Reservation = {
      id: reservationId,
      name,
      phone,
      date,
      time,
      guests,
      tableType,
      notes,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    const existingBookingsStr = localStorage.getItem('godamjeong_bookings');
    const existingBookings = existingBookingsStr ? JSON.parse(existingBookingsStr) : [];
    localStorage.setItem('godamjeong_bookings', JSON.stringify([...existingBookings, newReservation]));

    setConfirmedReservation(newReservation);
    setStep(4);
    onSuccess(newReservation);
  };

  const tableTypeLabels = {
    general: '메인 홀 안락석 (Cozy Hall)',
    window: '채광 좋은 창가석 (Scenic Window)',
    room: '아늑한 한옥 프라이빗 룸 (Traditional Room)',
    group: '대형 단체석 전용존 (Group Zone)'
  };

  const tableTypeDescriptions = {
    general: '따뜻한 우드 감성의 조명 아래, 정갈하게 정돈된 고담정 메인 홀 공간입니다.',
    window: '화사하고 개운한 아침 채광과 세련된 바깥 정경이 조화를 이루는 인기 좌석입니다.',
    room: '부모님 모시기, 바이어 비즈니스 회식 등 조용하고 아늑하게 정을 나눌 수 있는 독창적 한옥 공간입니다.',
    group: '8인에서 최대 16인까지 독자적으로 이용할 수 있는 고담정 대회의실형 단체 단독 공간입니다.'
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto font-sans animate-fade-in">
      <div 
        className="bg-[#FAF9F6] max-w-lg w-full overflow-hidden shadow-2xl relative my-8 animate-scale-up border border-black/5 flex flex-col max-h-[90vh] rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="bg-[#1A1A1A] text-white px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-[#8C7B6D]" />
            <h3 className="font-serif text-sm uppercase tracking-widest font-bold">Table Reservations</h3>
          </div>
          {step < 4 && (
            <button 
              onClick={onClose}
              className="text-stone-400 hover:text-white transition-colors text-[10px] uppercase tracking-wider border border-stone-800 px-3 py-1 rounded-none cursor-pointer font-bold"
            >
              Close
            </button>
          )}
        </div>

        {/* Progress Tracker Bar */}
        {step < 4 && (
          <div className="bg-[#F7F4F0] border-b border-black/5 py-3.5 px-6 flex justify-between items-center text-[9px] font-bold text-stone-400 shrink-0 uppercase tracking-widest">
            <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-[#8C7B6D]' : ''}`}>
              <span className={`w-4 h-4 flex items-center justify-center text-[9px] ${step >= 1 ? 'bg-[#8C7B6D] text-white' : 'bg-stone-200 text-stone-500'}`}>1</span> Date
            </span>
            <div className="h-[1px] bg-black/5 flex-1 mx-3" />
            <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-[#8C7B6D]' : ''}`}>
              <span className={`w-4 h-4 flex items-center justify-center text-[9px] ${step >= 2 ? 'bg-[#8C7B6D] text-white' : 'bg-stone-200 text-stone-500'}`}>2</span> Table
            </span>
            <div className="h-[1px] bg-black/5 flex-1 mx-3" />
            <span className={`flex items-center gap-1.5 ${step >= 3 ? 'text-[#8C7B6D]' : ''}`}>
              <span className={`w-4 h-4 flex items-center justify-center text-[9px] ${step >= 3 ? 'bg-[#8C7B6D] text-white' : 'bg-stone-200 text-stone-500'}`}>3</span> Info
            </span>
          </div>
        )}

        {/* Content Panel (Scrollable) */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-[#FAF9F6]">
          
          {/* STEP 1: Date & Time Selector */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="p-4 bg-white border border-black/5 text-xs text-stone-500 leading-relaxed rounded-none">
                <p>
                  <strong>휴무일 공지:</strong> 고담정은 <strong className="text-red-700 font-bold">매주 일요일 정기 휴무</strong>입니다. 그 외의 요일(월~토)은 점심 11:00부터 저녁 21:00까지 실시간 지정 가능합니다.
                </p>
              </div>

              {/* Date Selection Grid */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest">
                  1. 예약 날짜 선택
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {availableDates.map((item, idx) => {
                    const isSelected = date === item.dateString;
                    const isDisabled = item.isSunday;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => {
                          if (!isDisabled) setDate(item.dateString);
                        }}
                        className={`py-2 px-1 flex flex-col items-center justify-center transition-all rounded-none border ${
                          isDisabled
                            ? 'bg-stone-100 text-stone-300 border-transparent cursor-not-allowed opacity-50'
                            : isSelected
                            ? 'bg-[#1A1A1A] text-white border-transparent scale-102 font-bold'
                            : 'bg-white text-stone-700 hover:bg-stone-100 border-black/5'
                        }`}
                      >
                        <span className="text-[8px] uppercase font-sans tracking-widest">{item.weekday}요일</span>
                        <span className="text-xs font-sans font-bold mt-0.5">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Selection Grid */}
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest">
                  2. 방문 시간대 선택
                </label>
                
                <div className="space-y-4">
                  {/* Lunch Slots */}
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold tracking-widest uppercase block mb-2">LUNCH COURSE TIME</span>
                    <div className="grid grid-cols-4 gap-2">
                      {getAvailableTimes().slice(0, 8).map((slot, idx) => {
                        const isSelected = time === slot;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 text-xs font-sans transition-all font-bold rounded-none border ${
                              isSelected
                                ? 'bg-[#1A1A1A] text-white border-transparent'
                                : 'bg-white hover:bg-stone-100 text-stone-700 border-black/5'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dinner Slots */}
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold tracking-widest uppercase block mb-2">DINNER COURSE TIME</span>
                    <div className="grid grid-cols-4 gap-2">
                      {getAvailableTimes().slice(8).map((slot, idx) => {
                        const isSelected = time === slot;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 text-xs font-sans transition-all font-bold rounded-none border ${
                              isSelected
                                ? 'bg-[#1A1A1A] text-white border-transparent'
                                : 'bg-white hover:bg-stone-100 text-stone-700 border-black/5'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Guests & Table Selection */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Guest Count */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#8C7B6D]" />
                  1. 예약 인원수 선택
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
                    const isSelected = guests === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => {
                          setGuests(num);
                          if (num >= 6) {
                            setTableType('group');
                          } else if (tableType === 'group' && num < 6) {
                            setTableType('general');
                          }
                        }}
                        className={`py-2.5 font-bold font-sans text-xs transition-all rounded-none border ${
                          isSelected
                            ? 'bg-[#1A1A1A] text-white border-transparent scale-102'
                            : 'bg-white hover:bg-stone-50 text-stone-700 border-black/5'
                        }`}
                      >
                        {num}명
                      </button>
                    );
                  })}
                </div>
                {guests >= 6 && (
                  <p className="text-[10px] text-[#8C7B6D] font-semibold mt-2 bg-[#F7F4F0] px-3 py-2 border border-black/5">
                    * 6인 이상 단체석 예약은 고유한 단체 전용 스페이스로 최우선 배정됩니다.
                  </p>
                )}
              </div>

              {/* Table Style Options */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#8C7B6D]" />
                  2. 좌석 타입 지정
                </label>
                <div className="space-y-3">
                  {(['general', 'window', 'room', 'group'] as const).map((type) => {
                    const isSelected = tableType === type;
                    const isDisabled = type === 'group' && guests < 6;
                    
                    return (
                      <button
                        key={type}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => setTableType(type)}
                        className={`w-full text-left p-4 rounded-none transition-all border flex items-start gap-4 ${
                          isDisabled
                            ? 'bg-stone-100 border-transparent text-stone-300 opacity-40 cursor-not-allowed'
                            : isSelected
                            ? 'bg-white border-[#8C7B6D] shadow-sm'
                            : 'bg-white border-black/5 hover:bg-stone-50 text-stone-700'
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'border-[#8C7B6D] bg-[#8C7B6D] text-white' : 'border-stone-300'
                        }`}>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <div>
                          <h4 className={`text-xs font-bold ${isSelected ? 'text-[#8C7B6D]' : 'text-[#1A1A1A]'}`}>
                            {tableTypeLabels[type]}
                          </h4>
                          <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                            {tableTypeDescriptions[type]}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Customer Information */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="text-center bg-[#F7F4F0] py-3.5 px-4 border border-black/5 rounded-none">
                <span className="text-[9px] text-[#8C7B6D] uppercase tracking-wider block font-bold mb-1">Temporary Reservation Details</span>
                <span className="text-xs font-bold text-[#1A1A1A] font-sans">
                  {date} · {time} · {guests}명 · {tableTypeLabels[tableType].split(' ')[0]}
                </span>
              </div>

              {/* Guest Name */}
              <div className="space-y-1.5">
                <label htmlFor="guest-name" className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest">
                  예약자 성함
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  placeholder="실명 성함 입력"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-black/10 text-xs focus:outline-none focus:border-[#8C7B6D] bg-white rounded-none"
                />
              </div>

              {/* Guest Phone */}
              <div className="space-y-1.5">
                <label htmlFor="guest-phone" className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest">
                  연락처 연락처 번호
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  maxLength={13}
                  placeholder="010-0000-0000"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="w-full px-4 py-3 border border-black/10 text-xs focus:outline-none focus:border-[#8C7B6D] bg-white rounded-none font-sans"
                />
              </div>

              {/* Special Notes */}
              <div className="space-y-1.5">
                <label htmlFor="guest-notes" className="text-[10px] font-bold text-[#8C7B6D] block uppercase tracking-widest">
                  추가 요청사항 (선택사항)
                </label>
                <textarea
                  id="guest-notes"
                  rows={3}
                  placeholder="예: 조용하고 안락한 한옥룸 배치를 부탁드립니다, 아기 전용 좌석 요청 등"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 border border-black/10 text-xs focus:outline-none focus:border-[#8C7B6D] bg-white rounded-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Success Ticket Boarding Pass */}
          {step === 4 && confirmedReservation && (
            <div className="space-y-5 py-2">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 bg-[#F7F4F0] text-[#8C7B6D] border border-black/5 flex items-center justify-center mx-auto mb-3 rounded-none shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">예약이 성공적으로 확정되었습니다</h4>
                <p className="text-xs text-stone-500 font-sans">방문 시 프론트 가이드에 하단의 예약 패스 티켓을 보여주십시오.</p>
              </div>

              {/* Boarding Pass ticket */}
              <div className="bg-[#1A1A1A] text-white rounded-none overflow-hidden shadow-xl border border-black relative font-sans">
                {/* Top Notch pattern */}
                <div className="bg-[#8C7B6D] text-white text-[9px] font-bold py-2 text-center tracking-[0.2em] uppercase">
                  고담정 VIP RESERVATION PASS
                </div>

                {/* Main Pass Data */}
                <div className="p-6 space-y-5">
                  <div className="flex justify-between items-start border-b border-white/10 pb-4">
                    <div className="space-y-1">
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block">Guest Name</span>
                      <span className="text-sm font-bold text-amber-200">{confirmedReservation.name} 고객님</span>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block">Receipt Code</span>
                      <span className="text-xs font-mono font-bold text-amber-200">{confirmedReservation.id}</span>
                    </div>
                  </div>

                  {/* Grid details */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
                    <div>
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block mb-1">Date</span>
                      <span className="font-semibold text-stone-100 flex items-center gap-1.5 font-sans">
                        <CalendarDays className="w-3.5 h-3.5 text-[#8C7B6D]" /> {confirmedReservation.date}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block mb-1">Time</span>
                      <span className="font-semibold text-stone-100 flex items-center gap-1.5 font-sans">
                        <Clock className="w-3.5 h-3.5 text-[#8C7B6D]" /> {confirmedReservation.time}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block mb-1">Parties</span>
                      <span className="font-semibold text-stone-100 flex items-center gap-1.5 font-sans">
                        <Users className="w-3.5 h-3.5 text-[#8C7B6D]" /> {confirmedReservation.guests}명
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest block mb-1">Zone</span>
                      <span className="font-semibold text-stone-100">
                        {tableTypeLabels[confirmedReservation.tableType].split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Request block */}
                  {confirmedReservation.notes && (
                    <div className="bg-black/40 p-3 border border-white/5 text-[11px] text-stone-300">
                      <span className="text-[8px] text-stone-400 uppercase block font-bold mb-1">Memo</span>
                      <p className="italic">"{confirmedReservation.notes}"</p>
                    </div>
                  )}

                  {/* Address block */}
                  <div className="bg-white/5 p-3 border border-white/5 text-[11px] text-stone-300">
                    <span className="text-[8px] text-stone-400 uppercase block font-bold mb-1">Directions</span>
                    <p>{RESTAURANT_INFO.address}</p>
                    <p className="mt-1 text-stone-400 text-[10px]">Inquiry: {RESTAURANT_INFO.phone}</p>
                  </div>
                </div>

                {/* Ticket Tear line */}
                <div className="relative border-t border-dashed border-white/20 my-1 flex justify-between items-center px-4">
                  <div className="w-4 h-4 bg-[#FAF9F6] absolute -left-2 z-10 rounded-full" />
                  <div className="w-4 h-4 bg-[#FAF9F6] absolute -right-2 z-10 rounded-full" />
                </div>

                {/* Barcode representation */}
                <div className="p-5 text-center bg-black/20">
                  <div className="inline-block bg-white px-5 py-3 shadow-inner mb-3">
                    <div className="flex items-center gap-[1px] h-8 w-48 bg-transparent">
                      {[2,1,3,1,4,1,2,3,1,2,4,1,2,1,3,2,1,4,1,2,1,2,3,1,4,2,1].map((weight, idx) => (
                        <div 
                          key={idx} 
                          className="bg-black h-full" 
                          style={{ width: `${weight}px` }} 
                        />
                      ))}
                    </div>
                    <span className="text-[9px] text-stone-500 font-mono tracking-widest block mt-2">{confirmedReservation.id}</span>
                  </div>
                  <div className="text-[10px] text-stone-400 leading-relaxed max-w-sm mx-auto font-sans">
                    * 예약 확인 및 취소는 홈페이지 홈화면 상단의 "예약확인" 코너에서 언제든 간편하게 가능합니다.
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Buttons Footer */}
        <div className="p-6 bg-[#F7F4F0] border-t border-black/5 flex justify-between items-center shrink-0">
          {step === 4 ? (
            <button
              onClick={onClose}
              className="w-full bg-[#1A1A1A] hover:bg-[#333] text-white font-bold text-[10px] uppercase tracking-widest py-4 rounded-none shadow-md transition-all text-center cursor-pointer"
            >
              Confirm & Close Pass
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={step === 1}
                onClick={handlePrevStep}
                className={`flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold px-5 py-3 transition-all rounded-none border cursor-pointer ${
                  step === 1 ? 'text-stone-300 bg-stone-50 border-transparent cursor-not-allowed' : 'text-[#1A1A1A] bg-white border-black/15 hover:bg-stone-50'
                }`}
              >
                <ArrowLeft className="w-4 h-4 text-[#8C7B6D]" />
                Prev
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                className="flex items-center gap-1.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 rounded-none shadow-md transition-all cursor-pointer"
              >
                {step === 3 ? 'Issue Ticket' : 'Next'}
                <ArrowRight className="w-4 h-4 text-[#8C7B6D]" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
