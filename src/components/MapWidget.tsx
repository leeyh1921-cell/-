import React from 'react';
import { MapPin, Navigation, Train, Car, Info, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function MapWidget() {
  const mapCoordinates = {
    lat: 35.217601,
    lng: 129.1035669,
  };

  const googleMapEmbedUrl = `https://maps.google.com/maps?q=${mapCoordinates.lat},${mapCoordinates.lng}&z=17&t=m&hl=ko&output=embed`;

  return (
    <section id="location" className="py-24 bg-[#F7F4F0] border-b border-black/5 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C7B6D] font-bold block">
            LOCATION & DIRECTION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight leading-tight">
            찾아오시는 길 <span className="italic font-serif text-[#8C7B6D]">안내</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#8C7B6D]/30 mx-auto my-3" />
          <p className="text-[#8C7B6D] text-xs sm:text-sm leading-relaxed">
            부산 금정구 서동의 안심 보양 명가 고담정입니다. 몸과 마음을 정갈하게 깨워줄 뜨끈한 한 그릇을 찾아오시는 소중한 발걸음을 세심하게 보살핍니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Map Display Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white p-3 border border-black/5 overflow-hidden h-[380px] sm:h-[450px] relative group rounded-none">
              
              {/* Google Maps Embed Iframe */}
              <iframe
                title="고담정 구글 지도 위치"
                src={googleMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[10%] contrast-[110%] group-hover:grayscale-0 transition-all duration-500 rounded-none"
              />

              {/* Float Map Pin Card */}
              <div className="absolute top-6 left-6 bg-[#1A1A1A] text-white p-4 border border-black/5 shadow-lg text-xs max-w-[220px] pointer-events-none sm:block hidden animate-fade-in font-sans rounded-none">
                <span className="font-bold flex items-center gap-1.5 text-amber-300">
                  <MapPin className="w-3.5 h-3.5 text-[#8C7B6D]" />
                  고담정 어탕 & 막국수
                </span>
                <p className="text-stone-300 text-[10px] mt-2 leading-relaxed">
                  부산 금정구 서부로30번길 28 (서동역 1번 출구 도보 5분)
                </p>
              </div>
            </div>

            {/* Quick Link Buttons to Official Maps - Styled as premium blocks */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://naver.me/FmfmCMSs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#333] text-white font-bold text-[10px] uppercase tracking-widest py-4 rounded-none transition-colors text-center cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#8C7B6D]" />
                Naver Map Direction
              </a>
              <a
                href="https://maps.app.goo.gl/WiwMkSYnXNmTaVfT9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#8C7B6D] hover:bg-[#9c8c7f] text-white font-bold text-[10px] uppercase tracking-widest py-4 rounded-none transition-colors text-center cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#FAF9F6]" />
                Google Map Direction
              </a>
            </div>
          </div>

          {/* Directional Details Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Location Card */}
            <div className="bg-[#FAF9F6] border border-black/5 p-6 sm:p-8 space-y-6 rounded-none">
              <div>
                <span className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-widest block mb-1">Official Address</span>
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">{RESTAURANT_INFO.address}</h3>
                <p className="text-xs text-stone-500 mt-1">{RESTAURANT_INFO.addressDetail}</p>
              </div>

              <div className="border-t border-black/5 pt-5 flex gap-8">
                <div>
                  <span className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-widest block mb-1">Reservation Contact</span>
                  <span className="text-xs font-bold font-sans text-[#1A1A1A] flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-[#8C7B6D]" /> {RESTAURANT_INFO.phone}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-[#8C7B6D] font-bold uppercase tracking-widest block mb-1">Regular Dayoff</span>
                  <span className="text-xs font-bold text-red-700 mt-0.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" /> {RESTAURANT_INFO.closedDays}
                  </span>
                </div>
              </div>
            </div>

            {/* Directions List */}
            <div className="space-y-4 font-sans">
              
              {/* Subway Guide */}
              <div className="flex gap-4 p-4 hover:bg-white border border-transparent hover:border-black/5 transition-all rounded-none">
                <div className="w-10 h-10 bg-white border border-black/5 text-[#8C7B6D] flex items-center justify-center shrink-0 rounded-none">
                  <Train className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-[#1A1A1A] uppercase tracking-widest">도시철도 (지하철) 지하철 이용 시</h4>
                  <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                    부산 지하철 <strong>4호선 서동역 1번 출구</strong>에서 서동사거리 방면으로 약 250m 직진 후 <strong>서동우체국 골목</strong>으로 우회전하여 들어오십시오. 도보 약 5분 거리에 우측 1층에 자리하고 있습니다.
                  </p>
                </div>
              </div>

              {/* Car & Parking Guide */}
              <div className="flex gap-4 p-4 hover:bg-white border border-transparent hover:border-black/5 transition-all rounded-none">
                <div className="w-10 h-10 bg-white border border-black/5 text-[#8C7B6D] flex items-center justify-center shrink-0 rounded-none">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-[#1A1A1A] uppercase tracking-widest">자가용 자가용 및 주차장 이용 시</h4>
                  <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                    네비게이션에 <strong>"부산시 금정구 서부로30번길 28"</strong> 혹은 <strong>"고담정 어탕"</strong>을 검색해 주십시오. 매장 전면 전용 주차공간을 지원하며, 만차 시 인근 <strong>서동 공영주차장</strong>을 저렴하고 넓게 이용하실 수 있습니다.
                  </p>
                </div>
              </div>

              {/* Transit Tips */}
              <div className="flex gap-4 p-5 bg-[#FAF9F6] border border-black/5 text-xs text-stone-500 leading-relaxed rounded-none">
                <Info className="w-4 h-4 text-[#8C7B6D] shrink-0 mt-0.5" />
                <p>
                  <strong>로컬 미식 팁:</strong> 유명한 서동미로시장 입구에서 단 3분 거리입니다. 서동 시장 장보기 및 투어 코스 방문 전후로 정갈한 전통 보양 한 그릇을 즐기기에 훌륭한 동선입니다.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
