import { MenuItem, Review } from './types';
// @ts-expect-error: Vite jpg asset import
import eotangNoodleImg from './assets/images/eotang_guksu_new_1783652729561.jpg';
// @ts-expect-error: Vite jpg asset import
import eotangSujebiImg from './assets/images/eotang_sujebi_new_1783652908774.jpg';
// @ts-expect-error: Vite jpg asset import
import eotangUgeojiImg from './assets/images/eotang_ugeoji_new_1783653057509.jpg';
// @ts-expect-error: Vite jpg asset import
import mulMakguksuImg from './assets/images/mul_makguksu_new_1783653201703.jpg';
// @ts-expect-error: Vite jpg asset import
import bibimMakguksuImg from './assets/images/bibim_makguksu_new_1783653342604.jpg';
// @ts-expect-error: Vite jpg asset import
import deulgireumMakguksuImg from './assets/images/deulgireum_makguksu_new_1783653504073.jpg';

export const RESTAURANT_INFO = {
  name: '고담정 어탕 & 메밀막국수',
  slogan: '자연을 담은 정성 가득한 한 그릇',
  address: '부산시 금정구 서부로30번길 28 1층',
  addressDetail: '서동 185-11 (서동역 1번 출구에서 도보 5분)',
  phone: '051-525-0802',
  operatingHours: '매일 11:00 ~ 21:00 (라스트 오더 20:30)',
  breakTime: '브레이크 타임 15:00 ~ 17:00 (주말 브레이크 타임 없음)',
  closedDays: '매주 일요일 정기 휴무',
  parking: '매장 앞 주차 공간 지원 및 인근 공영주차장 이용 가능',
  description: '고담정은 부산 금정구 서동의 대표적인 보양 요리 전문점으로, 신선한 자연산 잡어를 통째로 고아내어 구수함과 칼칼함을 살린 전통 어탕국수와 메밀 특유의 은은한 향과 식감을 담은 수제 메밀막국수를 선보입니다. 자극적이지 않고 정직한 재료 본연의 맛으로 부모님을 모시고 가기 좋은 든든하고 깔끔한 서동의 찐 로컬 맛집입니다.',
};

export const IMAGES = {
  storefront: 'https://postfiles.pstatic.net/MjAyNDA2MDJfMTAz/MDAxNzE3MjU0NzI4NjM4.8XC-TlFiAalW9wx-tVnvTpjLs9USRJ3v7owYZAaFYjQg.JwR92kA487mrjSIyuTljoB8-QXJWXH1EaP3ojWZyQlMg.JPEG/SE-429168e7-2021-11ef-b517-a58243179121.jpg?type=w773',
  interior: 'https://postfiles.pstatic.net/MjAyNDA2MDFfMTc4/MDAxNzE3MjUxMjcxNjM0.3GQoUlWeRfsQXu-gaPj_ObIybmQo5ugnEVpheTPTFwgg.urFI7NN4ctfnTlAaXaiae2Rfcx7AqSiVEkxWYwQDpMMg.JPEG/20240601%EF%BC%BF155835.jpg?type=w773',
  tableSetting: 'https://postfiles.pstatic.net/MjAyNDA2MDFfMjI5/MDAxNzE3MjUxMjc2MjM1.hPd0tlz17vdVw8VKYeIffkmFYuUaXqwQAQBuJODBJeAg.DE6LWisJz3Hq2WM-5DFq8X0RULHwzV_rORMi0S5bw0kg.JPEG/20240601%EF%BC%BF161459.jpg?type=w773',
  eotangCloseUp: eotangSujebiImg,
  eotangNoodle: eotangNoodleImg,
  eotangUgeoji: eotangUgeojiImg,
  mulMakguksu: mulMakguksuImg,
  bibimMakguksu: bibimMakguksuImg,
  deulgireumMakguksu: deulgireumMakguksuImg,
  suyuuk: 'https://postfiles.pstatic.net/MjAyNDA2MDFfMTEy/MDAxNzE3MjUxMjc1NjYy.gr403O4uxDzqJDm-4emBcSTPb0eLcbF1AOF4m89p_4og.TtkDPmbINND3jzcJQjl9dc18Ss2ggQDLXSNsZ9-Sxdog.JPEG/20240601%EF%BC%BF160746.jpg?type=w773',
  plating: 'https://postfiles.pstatic.net/MjAyNTEyMTZfMTUz/MDAxNzY1ODg1Mzc3NzQ2.ydtnboKrp46IPieysgpy-5wAUiO74bmtHGt6xRkMKFgg.ANKZf3LFrJ6NzSyHcGbPIodA6cGEKb77GNRYRwHOEu8g.JPEG/KakaoTalk_20251216_182650898.jpg?type=w773'
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'eotang-guksu',
    name: '어탕국수 (Fish Soup Noodles)',
    description: '신선한 자연산 잡어를 곱게 갈아 시래기와 푹 끓여낸 걸쭉하고 진한 국물에 부드러운 소면사리가 가득 들어간 시그니처 보양 국수입니다. (어탕 메뉴 주문 시 작은 보울 공기밥이 함께 제공됩니다.)',
    price: 10000,
    category: 'eotang',
    imageUrl: IMAGES.eotangNoodle,
    tags: ['대표메뉴', '강력추천', '보양식'],
    isBest: true,
  },
  {
    id: 'eotang-sujebi',
    name: '어탕수제비 (Fish Soup Sujebi)',
    description: '매일 아침 직접 정성껏 쳐서 반죽한 고품격 쫄깃 수제비를 칼칼하고 개운한 고담정 특제 어탕 국물에 수놓은 인기 식사 메뉴입니다. (작은 밥 무료 제공)',
    price: 10000,
    category: 'eotang',
    imageUrl: IMAGES.eotangCloseUp,
    tags: ['대표메뉴', '인기폭발', '손반죽'],
    isPopular: true,
  },
  {
    id: 'eotang-ugeoji',
    name: '어탕우거지 (Fish Soup with Cabbage)',
    description: '구수하고 건강에 좋은 청정 국산 우거지를 장시간 푹 고아 우려내어, 시원하고 속이 든든하게 풀어지는 해장과 영양 보충의 일등공신 메뉴입니다.',
    price: 10000,
    category: 'eotang',
    imageUrl: IMAGES.eotangUgeoji,
    tags: ['섬유질', '해장추천', '웰빙'],
  },
  {
    id: 'makguksu-mul',
    name: '메밀 물막국수 (Cold Buckwheat Noodles)',
    description: '메밀 본연의 은은한 향을 살린 수제 메밀면과 아삭한 무순, 살얼음을 동동 띄운 특제 과일 동치미 배합 육수가 조화를 이루어 가슴 속까지 씻겨나갈 시원함을 드립니다.',
    price: 9000,
    category: 'makguksu',
    imageUrl: IMAGES.mulMakguksu,
    tags: ['여름별미', '시원한육수', '메밀향'],
    isBest: true,
  },
  {
    id: 'makguksu-bibim',
    name: '메밀 비빔막국수 (Spicy Buckwheat Noodles)',
    description: '자극적인 캡사이신 대신 신선한 배, 사과 등의 천연 과일과 국산 고춧가루로 숙성한 특제 새콤달콤 비법 양념장과 고소한 들깨가 어우러진 비빔 막국수.',
    price: 9500,
    category: 'makguksu',
    imageUrl: IMAGES.bibimMakguksu,
    tags: ['매콤달콤', '새콤', '입맛자극'],
    isPopular: true,
  },
  {
    id: 'makguksu-deulgireum',
    name: '메밀 들기름막국수 (Perilla Oil Buckwheat Noodles)',
    description: '엄선된 최상급 국내산 들기름을 가득 둘러 면 고유의 식감과 깊은 고소함을 이끌어내고, 특제 감칠맛 양조간장과 고운 김가루를 더해 담백함과 은은한 중독성을 선사합니다.',
    price: 9500,
    category: 'makguksu',
    imageUrl: IMAGES.deulgireumMakguksu,
    tags: ['요즘대세', '은은한고소함', '초특급인기'],
  },
  {
    id: 'makguksu-hoe',
    name: '명태회막국수 (Pollock Sashimi Buckwheat Noodles)',
    description: '동해안 정통 방식으로 비법 양념에 무쳐내어 쫀득하고 쫄깃한 식감을 살린 명태회무침을 매콤한 비빔국수 위에 아낌없이 올린 프리미엄 명품 막국수입니다.',
    price: 11000,
    category: 'makguksu',
    imageUrl: IMAGES.plating,
    tags: ['명품메뉴', '명태회무침', '미식가추천'],
  },
  {
    id: 'suyuuk-taste',
    name: '야들야들 맛보기 수육 (Mini Boiled Pork)',
    description: '각종 한방 약재와 월계수잎을 아끼지 않고 가마솥에 정성껏 삶아 기름기를 쏙 빼고 담백야들함만 남긴 가성비 만점 사이드 수육 접시입니다.',
    price: 12000,
    category: 'side',
    imageUrl: IMAGES.suyuuk,
    tags: ['꿀조합사이드', '한방수육', '야들야들'],
    isBest: true,
  },
  {
    id: 'suyuuk-full',
    name: '명품 모듬 수육 (Full Boiled Pork)',
    description: '육즙을 촉촉하게 머금은 부드러운 오겹 수육 고기와 곁들임 보쌈김치, 새우젓, 아삭한 고추 마늘을 가득 한 상으로 차려내어 술안주 및 단체 식사에 최적인 플레이트.',
    price: 25000,
    category: 'side',
    imageUrl: IMAGES.suyuuk,
    tags: ['단체추천', '회식인기', '육즙가득'],
  },
  {
    id: 'buckwheat-jeon',
    name: '전통 바삭 메밀전',
    description: '메밀가루와 야채, 김치를 매우 얇고 가볍게 펴 발라 프라이팬에 바삭바삭하게 지져내어, 기름지지 않고 담백해 메밀면과 싸 먹으면 천상의 궁합을 이룹니다.',
    price: 6000,
    category: 'side',
    imageUrl: IMAGES.interior,
    tags: ['사이드궁합', '바삭담백', '가성비최고'],
  },
  {
    id: 'seasonal-kong',
    name: '서리태 검은콩국수 (여름 시즌 한정)',
    description: '100% 엄선된 국내산 서리태(검은콩)를 통째로 곱고 미세하게 갈아 크림처럼 진하고 고소한 국물이 돋보이는 고담정 여름철 특급 건강 콩국수입니다.',
    price: 10000,
    category: 'seasonal',
    imageUrl: IMAGES.tableSetting,
    tags: ['계절한정', '서리태100%', '크리미고소함'],
  },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: '콩지 (네이버 블로그)',
    rating: 5,
    title: '엄마가 한 숟가락 뜨시고 바로 대만족하신 서동 찐맛집!',
    content: '어탕국수가 빨간 우거지 해장국처럼 걸쭉한데 추어탕보다 훨씬 깔끔하고 짠맛이나 비린맛이 전혀 없어요! 면을 정말 좋아하는데 면발에 깊은 국물이 잘 스며들어 있고, 다 먹고 말아먹을 밥까지 줘서 일석이조였습니다. 사장님이 정말 자부심 있으실 만합니다.',
    date: '2024-06-02',
    platform: 'naver',
  },
  {
    id: '2',
    author: '라파 (라파의 인생이야기)',
    rating: 5,
    title: '점심시간 어르신들이 꽉 채운 검증된 로컬 핫플',
    content: '서동역 근처 어탕 수제비 최고봉 고담정입니다. 산초가루와 들깨가루 살짝 더해서 쫄깃한 손수제비 떠먹으니 보양이 절로 되는 기분입니다. 정갈한 밑반찬 가짓수도 푸짐해서 엄마 손맛 정성이 고스란히 전해집니다. 속이 종일 편안해요.',
    date: '2025-12-16',
    platform: 'naver',
  },
  {
    id: '3',
    author: 'j47*** (Everything I Like)',
    rating: 5,
    title: '가성비와 맛, 밑반찬 구색까지 모두 갖춘 서동 명소',
    content: '메밀 막국수도 시원하고 너무 맛있네요! 얇고 노릇하게 부친 메밀전하고 야들야들한 맛보기 수육을 같이 세트로 즐겼는데, 수육이 한방 향 은은하고 껍데기 부분까지 쫀득쫀득합니다. 더운 날 물막국수 국물 들이켜면 더위가 바로 날아갑니다.',
    date: '2024-06-01',
    platform: 'naver',
  },
  {
    id: '4',
    author: 'ziodh (누수하수구전문 블로거)',
    rating: 5,
    title: '식사 후에 더부룩함 없이 든든한 정직한 보양 한 그릇',
    content: '고담정 어탕은 조미료 범벅의 자극적인 맛이 전혀 아닙니다. 좋은 생선 본연의 구수함과 보양 한약재처럼 건강하고 정직한 한 그릇이라는 느낌이 강하게 듭니다. 깔끔한 식당 내부와 친절하신 이모님들 덕분에 또 가고 싶어지는 곳입니다.',
    date: '2026-04-11',
    platform: 'naver',
  },
];
