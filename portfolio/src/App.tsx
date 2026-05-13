import React, { useState, useEffect } from 'react';

// 히말라야 14좌 데이터 (한글화 및 위키미디어 실제 이미지 경로 + 지도 X/Y 좌표 추가)
const PEAKS_DATA = [
  { 
    id: 1, name: '에베레스트', height: 8848, range: '마할랑구르 히말라야', firstAscent: '1953', 
    desc: '세계에서 가장 높은 산이자 지구의 최고봉입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg?width=800',
    mapX: 70, mapY: 68
  },
  { 
    id: 2, name: 'K2', height: 8611, range: '발토로 카라코람', firstAscent: '1954', 
    desc: '등반이 매우 어려워 등반가들 사이에서 \'야만의 산(Savage Mountain)\'이라 불립니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/K2_2006b.jpg?width=800',
    mapX: 15, mapY: 30
  },
  { 
    id: 3, name: '칸첸중가', height: 8586, range: '칸첸중가 히말라야', firstAscent: '1955', 
    desc: '인도에서 가장 높고, 네팔에서는 두 번째로 높은 성스러운 산입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kangchenjunga.JPG?width=800',
    mapX: 88, mapY: 80
  },
  { 
    id: 4, name: '로체', height: 8516, range: '마할랑구르 히말라야', firstAscent: '1956', 
    desc: '사우스 콜(South Col)을 통해 에베레스트와 연결되어 있는 봉우리입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lhotse.jpg?width=800',
    mapX: 72, mapY: 71
  },
  { 
    id: 5, name: '마칼루', height: 8485, range: '마할랑구르 히말라야', firstAscent: '1955', 
    desc: '사면이 완벽한 피라미드 모양을 띠고 있는 고립된 봉우리입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Makalu.jpg?width=800',
    mapX: 76, mapY: 73
  },
  { 
    id: 6, name: '초오유', height: 8188, range: '마할랑구르 히말라야', firstAscent: '1954', 
    desc: '14좌 중에서 상대적으로 등반이 가장 수월한 산으로 알려져 있습니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/ChoOyu-fromGokyo.jpg?width=800',
    mapX: 66, mapY: 66
  },
  { 
    id: 7, name: '다울라기리 1봉', height: 8167, range: '다울라기리 히말라야', firstAscent: '1960', 
    desc: '단일 국가(네팔) 영토 내에 온전히 위치한 산 중에서 가장 높은 산입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dhaulagiri_mountain.jpg?width=800',
    mapX: 45, mapY: 62
  },
  { 
    id: 8, name: '마나슬루', height: 8163, range: '만시리 히말라야', firstAscent: '1956', 
    desc: '산스크리트어로 \'영혼의 산\'이라는 아름다운 뜻을 가지고 있습니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Manaslu.JPG?width=800',
    mapX: 53, mapY: 67
  },
  { 
    id: 9, name: '낭가파르바트', height: 8126, range: '낭가파르바트 히말라야', firstAscent: '1953', 
    desc: '파키스탄에 위치하며, 주변 지형에서 수직으로 거대하게 솟아오른 웅장한 봉우리입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nanga_parbat.jpg?width=800',
    mapX: 12, mapY: 48
  },
  { 
    id: 10, name: '안나푸르나 1봉', height: 8091, range: '안나푸르나 히말라야', firstAscent: '1950', 
    desc: '인류가 최초로 등정한 8,000m 봉우리이자, 통계상 가장 위험한 산 중 하나입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Annapurna_I.jpg?width=800',
    mapX: 49, mapY: 65
  },
  { 
    id: 11, name: '가셔브룸 1봉', height: 8080, range: '발토로 카라코람', firstAscent: '1958', 
    desc: '눈에 잘 띄지 않아 \'숨겨진 봉우리(Hidden Peak)\'라는 별명을 가지고 있습니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gasherbrum_I.jpg?width=800',
    mapX: 20, mapY: 29
  },
  { 
    id: 12, name: '브로드 피크', height: 8051, range: '발토로 카라코람', firstAscent: '1957', 
    desc: '정상의 능선이 넓고 평탄하여 붙여진 이름으로 가셔브룸 산괴에 속합니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Broad_Peak.JPG?width=800',
    mapX: 17, mapY: 33
  },
  { 
    id: 13, name: '가셔브룸 2봉', height: 8034, range: '발토로 카라코람', firstAscent: '1956', 
    desc: '카라코람 산맥의 가셔브룸 산괴에서 세 번째로 높은 봉우리입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gasherbrum2.jpg?width=800',
    mapX: 18, mapY: 35
  },
  { 
    id: 14, name: '시샤팡마', height: 8027, range: '주갈 히말라야', firstAscent: '1964', 
    desc: '14좌 중 유일하게 티베트(중국) 영토 내에 온전히 속해 있는 봉우리입니다.', 
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shishapangma.jpg?width=800',
    mapX: 58, mapY: 54
  }
];

// 1. 글로벌 스타일 (눈 내리는 애니메이션, 한글 폰트 등)
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{
    __html: `
      /* 영문 및 한글 폰트(나눔명조, Noto Sans KR) 임포트 */
      @import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&family=Noto+Sans+KR:wght@300;400;500;700&display=swap');

      body {
        font-family: 'Noto Sans KR', sans-serif;
        background-color: #020617; /* slate-950 */
        color: #f8fafc;
        margin: 0;
        overflow-x: hidden;
        word-break: keep-all; /* 한글 단어 끊김 방지 */
      }

      /* 제목과 디스플레이 텍스트는 명조체 적용 */
      h1, h2, h3, .font-display {
        font-family: 'Nanum Myeongjo', serif;
      }

      /* 커스텀 스크롤바 */
      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: #0f172a; }
      ::-webkit-scrollbar-thumb { background: #38bdf8; border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover { background: #0ea5e9; }

      /* 애니메이션 */
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in-up {
        animation: fadeInUp 1s ease-out forwards;
      }

      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }

      /* 배경 그라데이션 오버레이 */
      .bg-mountain-gradient {
        background: radial-gradient(circle at top, #1e293b 0%, #020617 70%);
      }
    `
  }} />
);

// 2. 인라인 SVG 아이콘 컴포넌트들
const MountainIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/></svg>
);

const CompassIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
);

const MapIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>
);

const LocationIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

// 3. 페이지 뷰 컴포넌트: HOME
function HomeView({ navigate }: { navigate: (page: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4 animate-fade-in-up">
      <div className="animate-float mb-8 text-cyan-400">
        <MountainIcon className="w-24 h-24 mx-auto opacity-80" />
      </div>
      <h1 className="text-5xl md:text-8xl font-extrabold tracking-widest mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 font-display drop-shadow-2xl">
        히말라야 14좌
      </h1>
      <p className="text-lg md:text-2xl text-cyan-100/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
        해발 8,000미터가 넘는 지구상의 14개 독립된 봉우리, 그 웅장하고 경이로운 '8천미터 고봉(Eight-Thousanders)'의 세계를 발견해보세요.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
        <button 
          onClick={() => navigate('PEAKS')}
          className="px-10 py-4 rounded-none bg-cyan-600/20 hover:bg-cyan-500/40 text-cyan-100 font-semibold border border-cyan-500/50 transition-all backdrop-blur-sm flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
        >
          14좌 탐험하기 <CompassIcon className="w-5 h-5" />
        </button>
        <button 
          onClick={() => navigate('ABOUT')}
          className="px-10 py-4 rounded-none bg-transparent hover:bg-slate-800/50 text-slate-300 font-semibold border border-slate-700 transition-all flex items-center justify-center gap-3"
        >
          역사와 이야기 <MapIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// 4. 페이지 뷰 컴포넌트: PEAKS
function PeaksView() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="text-center mb-16 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">8,000미터 14좌</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          가장 높은 에베레스트부터 신비로운 시샤팡마까지, 높이 순으로 정렬되었습니다.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {PEAKS_DATA.map((peak, index) => (
          <div 
            key={peak.id} 
            className="group relative bg-slate-900/40 backdrop-blur-md border border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col h-full rounded-xl"
            style={{ animation: `fadeInUp 0.6s ease-out forwards`, animationDelay: `${index * 0.05}s`, opacity: 0 }}
          >
            {/* 산 사진 영역 */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-800">
              <img 
                src={peak.image} 
                alt={peak.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              {/* 하단 그라데이션 오버레이 */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              
              {/* 순위 배지 */}
              <span className="absolute top-4 right-4 text-xs font-bold px-3 py-1 bg-black/60 backdrop-blur-md text-cyan-400 border border-cyan-500/30 rounded-full shadow-lg">
                #{peak.id}
              </span>
            </div>
            
            {/* 텍스트 컨텐츠 영역 */}
            <div className="p-6 flex flex-col flex-grow relative z-10 -mt-8">
              <h3 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors drop-shadow-md">
                {peak.name}
              </h3>
              
              <div className="text-3xl font-light text-cyan-50 mt-1 mb-4 tracking-tighter drop-shadow-sm font-sans">
                {peak.height.toLocaleString()}<span className="text-base text-slate-400 ml-1">m</span>
              </div>
              
              <p className="text-slate-300 text-sm mb-6 flex-grow leading-relaxed font-light">
                {peak.desc}
              </p>
              
              <div className="mt-auto pt-4 border-t border-slate-700/60 flex flex-col gap-2 text-sm text-slate-400">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-500">산맥 위치</span>
                  <span className="text-slate-200 text-right">{peak.range}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-500">초등 연도</span>
                  <span className="text-slate-200">{peak.firstAscent}년</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. 페이지 뷰 컴포넌트: ABOUT
function AboutView() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-4 animate-fade-in-up">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">죽음의 지대 (Death Zone)</h2>
        <p className="text-slate-400">인간의 한계를 시험하는 8,000미터 너머의 이야기</p>
      </div>
      
      <div className="space-y-16">
        {/* 첫 번째 섹션: 죽음의 지대 */}
        <section className="flex flex-col md:flex-row gap-10 items-center bg-slate-900/40 p-6 md:p-8 border border-slate-800 rounded-xl group hover:border-cyan-900/50 transition-all">
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg shadow-2xl relative">
            {/* 시각적 효과를 위한 오버레이 */}
            <div className="absolute inset-0 bg-cyan-900/20 mix-blend-overlay z-10"></div>
            <img 
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Hillary_Step_near_Everest_top_(retouched).jpg?width=800" 
              alt="에베레스트 정상 부근 힐러리 스텝의 데스존(Death Zone)" 
              className="w-full h-72 md:h-80 object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-5">
            <h3 className="text-2xl font-display text-cyan-400 font-bold flex items-center gap-2">
              <MountainIcon className="w-6 h-6" /> 8,000미터 너머의 세계
            </h3>
            <p className="text-slate-300 leading-relaxed font-light text-lg break-keep">
              고산 등반에서 <strong>'죽음의 지대'</strong>란 산소량이 인간의 생명을 장기간 유지하기에 턱없이 부족한 고도를 말합니다. 일반적으로 해발 8,000미터(26,000피트)를 그 기준으로 삼으며, 히말라야와 카라코람에 위치한 이 14개의 봉우리는 모두 이 가혹하고 치명적인 영역에 속해 있습니다.
            </p>
            <p className="text-slate-400 leading-relaxed font-light text-base break-keep">
              이곳에서는 헬기를 통한 구조가 사실상 불가능하며, 뇌에 산소가 부족해져 환각을 겪거나 극도의 피로감으로 인해 스스로의 몸을 가누는 것조차 기적이 됩니다.
            </p>
          </div>
        </section>

        {/* 두 번째 섹션: 히말라야의 왕관 */}
        <section className="flex flex-col md:flex-row-reverse gap-10 items-center bg-slate-900/40 p-6 md:p-8 border border-slate-800 rounded-xl group hover:border-cyan-900/50 transition-all">
           <div className="w-full md:w-1/2 overflow-hidden rounded-lg shadow-2xl relative">
            <div className="absolute inset-0 bg-slate-900/20 mix-blend-overlay z-10"></div>
            <img 
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Everest_with_religous_flag.jpg?width=800" 
              alt="히말라야 산맥과 타르초(기도 깃발)" 
              className="w-full h-72 md:h-80 object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-5">
            <h3 className="text-2xl font-display text-slate-200 font-bold flex items-center gap-2">
              <CompassIcon className="w-6 h-6 text-slate-400" /> 히말라야의 왕관
            </h3>
            <p className="text-slate-300 leading-relaxed font-light text-lg break-keep">
              14좌를 모두 등정하는 것은 고산 등반 역사상 최고의 업적 중 하나로 여겨지며 <strong>'히말라야의 왕관'</strong>을 썼다고 표현합니다. 전설적인 산악인 <strong>라인홀트 메스너(Reinhold Messner)</strong>가 1986년에 이 위업을 세계 최초로 달성했습니다.
            </p>
            <p className="text-slate-400 leading-relaxed font-light text-base break-keep">
              특히 그는 14좌 모두를 산소통의 도움 없이(무산소) 등정하는 경이로운 기록을 세웠으며, 이는 인간의 육체와 정신력이 자연의 섭리를 어떻게 극복할 수 있는지 보여주는 위대한 상징으로 남아있습니다. 한국에서는 故 박영석 대장이 아시아 최초로 14좌를 완등한 바 있습니다.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

// 6. 페이지 뷰 컴포넌트: MAP (인터랙티브 지도)
function MapView() {
  const [selectedPeak, setSelectedPeak] = useState(PEAKS_DATA[0]);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 animate-fade-in-up flex flex-col lg:flex-row gap-8">
      {/* 지도 영역 */}
      <div className="w-full lg:w-2/3 h-[500px] lg:h-[700px] bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        {/* 지형도 배경 효과 (Grid & Radial) */}
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ 
            backgroundImage: `
              radial-gradient(circle at 20% 35%, rgba(6, 182, 212, 0.15) 0%, transparent 40%),
              radial-gradient(circle at 75% 65%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
              repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px),
              repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)
            `
          }}
        ></div>
        
        {/* 히말라야-카라코람 연결선 (디자인 요소) */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
          <path d="M 15% 30% Q 30% 55% 90% 80%" stroke="#06b6d4" strokeWidth="2" fill="none" strokeDasharray="6,6" />
        </svg>

        <h3 className="absolute top-6 left-6 text-xl font-display font-bold text-slate-300 drop-shadow-md z-20">
          히말라야 및 카라코람 산맥 분포도
        </h3>

        {/* 14좌 마커 렌더링 */}
        {PEAKS_DATA.map(peak => {
          const isSelected = selectedPeak.id === peak.id;
          return (
            <div 
              key={peak.id}
              className={`absolute w-4 h-4 -ml-2 -mt-2 rounded-full cursor-pointer transition-all duration-300 z-10 
                ${isSelected ? 'bg-cyan-400 scale-150 shadow-[0_0_20px_#22d3ee]' : 'bg-slate-400 hover:bg-cyan-300 hover:scale-125'}`}
              style={{ left: `${peak.mapX}%`, top: `${peak.mapY}%` }}
              onClick={() => setSelectedPeak(peak)}
            >
              {/* 선택된 마커 파동 효과 */}
              {isSelected && (
                <span className="absolute inset-0 rounded-full animate-ping bg-cyan-400 opacity-60"></span>
              )}
              {/* 마커 이름 툴팁 */}
              <span className={`absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-semibold transition-opacity duration-300 pointer-events-none
                ${isSelected ? 'text-cyan-300 opacity-100 drop-shadow-lg' : 'text-slate-300 opacity-0 group-hover:opacity-100'}`}
              >
                {peak.name}
              </span>
            </div>
          );
        })}

        <div className="absolute bottom-4 right-4 bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-400 backdrop-blur-md">
          * 점을 클릭하여 산의 정보를 확인하세요. (위치는 상대적 분포입니다)
        </div>
      </div>

      {/* 선택된 산 상세 패널 */}
      <div className="w-full lg:w-1/3 flex flex-col">
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-700 rounded-xl overflow-hidden shadow-2xl lg:sticky lg:top-28 transition-all duration-500">
          {/* 패널 이미지 */}
          <div className="h-64 sm:h-80 lg:h-64 overflow-hidden relative bg-slate-800">
            <img 
              src={selectedPeak.image} 
              alt={selectedPeak.name} 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <span className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-cyan-400 font-bold text-sm px-4 py-1.5 rounded-full border border-cyan-500/30">
              #{selectedPeak.id}
            </span>
          </div>
          
          {/* 패널 텍스트 정보 */}
          <div className="p-6 md:p-8 lg:p-6">
            <h3 className="text-3xl font-display font-bold text-white mb-1">{selectedPeak.name}</h3>
            <div className="text-2xl font-light text-cyan-300 mb-5 font-sans tracking-tight">
              {selectedPeak.height.toLocaleString()}<span className="text-sm text-slate-400 ml-1">m</span>
            </div>
            
            <p className="text-slate-300 leading-relaxed font-light mb-8 text-base break-keep">
              {selectedPeak.desc}
            </p>
            
            <div className="space-y-4 pt-5 border-t border-slate-700/60 text-sm">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-500">산맥 위치</span>
                <span className="text-slate-200">{selectedPeak.range}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-500">초등 연도</span>
                <span className="text-slate-200">{selectedPeak.firstAscent}년</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. 메인 App 컴포넌트 (상태 라우팅 및 레이아웃 관리)
export default function App() {
  const [currentPage, setCurrentPage] = useState('HOME');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'HOME', label: '홈', icon: <MountainIcon className="w-4 h-4" /> },
    { id: 'PEAKS', label: '14좌', icon: <MapIcon className="w-4 h-4" /> },
    { id: 'MAP', label: '지도', icon: <LocationIcon className="w-4 h-4" /> },
    { id: 'ABOUT', label: '이야기', icon: <CompassIcon className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-cyan-900 selection:text-cyan-100 bg-mountain-gradient">
      <GlobalStyles />
      
      {/* Background stars / snow effect (CSS simulated) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>

      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="text-2xl font-display font-bold tracking-widest cursor-pointer flex items-center gap-3 text-white"
            onClick={() => setCurrentPage('HOME')}
          >
            <MountainIcon className="w-6 h-6 text-cyan-400" />
            <span>히말라야<span className="text-cyan-500 ml-1">14</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-2 text-sm tracking-widest font-semibold transition-colors ${
                  currentPage === item.id 
                    ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' 
                    : 'text-slate-400 hover:text-white pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Nav (Icons only) */}
          <div className="md:hidden flex gap-4">
             {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`p-2 transition-colors ${
                  currentPage === item.id ? 'text-cyan-400' : 'text-slate-500'
                }`}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-28 pb-12 relative z-10">
        {currentPage === 'HOME' && <HomeView navigate={setCurrentPage} />}
        {currentPage === 'PEAKS' && <PeaksView />}
        {currentPage === 'MAP' && <MapView />}
        {currentPage === 'ABOUT' && <AboutView />}
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-800/50 bg-slate-950/50 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-600 text-sm flex flex-col items-center">
          <MountainIcon className="w-8 h-8 mb-4 opacity-20" />
          <p className="font-display tracking-widest mb-2 font-bold">세계의 지붕, 히말라야</p>
          <p>© {new Date().getFullYear()} Himalaya 14. 단일 파일 컴포넌트로 제작되었습니다.</p>
        </div>
      </footer>
    </div>
  );
}