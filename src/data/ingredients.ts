import { Ingredient, CategoryId, PresetRecipe, PricingPlan } from '../types/burger';

export const INGREDIENTS_DB: Record<CategoryId, Ingredient[]> = {
  bun: [
    {
      id: 'bun_brioche',
      name: '브리오슈 번',
      category: 'bun',
      price: 2000,
      kcal: 220,
      protein: 6,
      height: 3.0,
      emoji: '🥯',
      desc: '프랑스산 버터 풍미 가득한 황금빛 소프트 번',
      topStyle: 'from-amber-400 via-amber-500 to-amber-600 border-amber-700',
      bottomStyle: 'from-amber-500 to-amber-700'
    },
    {
      id: 'bun_squid',
      name: '오징어먹물 번',
      category: 'bun',
      price: 2500,
      kcal: 210,
      protein: 7,
      height: 3.0,
      emoji: '🖤',
      desc: '천연 오징어먹물로 반죽한 고소하고 힙한 차콜 블랙 번',
      topStyle: 'from-stone-700 via-stone-800 to-stone-950 border-black',
      bottomStyle: 'from-stone-800 to-black'
    },
    {
      id: 'bun_sesame',
      name: '클래식 참깨번',
      category: 'bun',
      price: 1800,
      kcal: 200,
      protein: 5,
      height: 2.8,
      emoji: '🍞',
      desc: '황금빛 빵 위에 고소한 볶음 참깨가 가득한 정통 아메리칸 번',
      topStyle: 'from-amber-300 via-amber-400 to-amber-600 border-amber-700',
      bottomStyle: 'from-amber-400 to-amber-600'
    },
    {
      id: 'bun_oat',
      name: '글루텐프리 귀리번',
      category: 'bun',
      price: 2800,
      kcal: 175,
      protein: 8,
      height: 2.7,
      emoji: '🌾',
      desc: '통귀리와 아몬드가루로 빚은 소화 편한 저당 헬시 번',
      topStyle: 'from-stone-300 via-amber-200 to-amber-400 border-stone-500',
      bottomStyle: 'from-amber-200 to-amber-500'
    }
  ],
  patty: [
    {
      id: 'patty_beef',
      name: '스매쉬드 앵거스 비프',
      category: 'patty',
      price: 3500,
      kcal: 280,
      protein: 24,
      height: 2.0,
      emoji: '🥩',
      desc: '100% 블랙앵거스 직화 그릴 육즙 폭탄 패티',
      layerClass: 'w-56 sm:w-64 h-9 bg-gradient-to-b from-amber-900 via-stone-900 to-black rounded-2xl border-b-4 border-black shadow-md'
    },
    {
      id: 'patty_chicken',
      name: '크리스피 치킨 패티',
      category: 'patty',
      price: 3200,
      kcal: 260,
      protein: 20,
      height: 2.2,
      emoji: '🍗',
      desc: '겉은 바삭 속은 촉촉한 국내산 닭다리살 통패티',
      layerClass: 'w-56 sm:w-64 h-9 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl border-b-4 border-amber-800 shadow-md'
    },
    {
      id: 'patty_shrimp',
      name: '탱글 통새우 패티',
      category: 'patty',
      price: 3800,
      kcal: 230,
      protein: 16,
      height: 2.0,
      emoji: '🍤',
      desc: '통통한 알새우가 가득 씹히는 골든 프라이드 패티',
      layerClass: 'w-52 sm:w-60 h-8 bg-gradient-to-r from-orange-300 via-amber-300 to-orange-400 rounded-2xl border-b-4 border-orange-600 shadow-md'
    },
    {
      id: 'patty_plant',
      name: '비욘드 플랜트 패티',
      category: 'patty',
      price: 3600,
      kcal: 210,
      protein: 19,
      height: 1.9,
      emoji: '🌱',
      desc: '완두콩 단백질로 빚은 100% 식물성 클린 패티',
      layerClass: 'w-54 sm:w-60 h-8 bg-gradient-to-b from-emerald-950 via-stone-800 to-stone-900 rounded-2xl border-b-4 border-emerald-900 shadow-md'
    }
  ],
  cheese: [
    {
      id: 'cheese_cheddar',
      name: '멜팅 아메리칸 체다',
      category: 'cheese',
      price: 1000,
      kcal: 100,
      protein: 6,
      height: 0.4,
      emoji: '🧀',
      desc: '뜨거운 패티 위에서 흘러내리는 진하고 고소한 옐로우 치즈',
      layerClass: 'w-52 sm:w-60 h-3 bg-amber-300 rounded-md shadow-sm'
    },
    {
      id: 'cheese_mozza',
      name: '스위스 모짜렐라',
      category: 'cheese',
      price: 1200,
      kcal: 110,
      protein: 7,
      height: 0.5,
      emoji: '🤍',
      desc: '부드럽고 쫄깃하게 길게 늘어나는 담백한 모짜렐라 치즈',
      layerClass: 'w-52 sm:w-60 h-3 bg-amber-50 rounded-md shadow-sm border border-stone-300'
    },
    {
      id: 'cheese_pepperjack',
      name: '스파이시 페퍼잭',
      category: 'cheese',
      price: 1300,
      kcal: 105,
      protein: 6,
      height: 0.4,
      emoji: '🌶️',
      desc: '할라피뇨 플레이크가 콕콕 박혀 알싸한 풍미의 몬터레이 잭',
      layerClass: 'w-52 sm:w-60 h-3 bg-amber-100 rounded-md shadow-sm border border-orange-400'
    }
  ],
  topping: [
    {
      id: 'top_bacon',
      name: '스모크 베이컨',
      category: 'topping',
      price: 1500,
      kcal: 120,
      protein: 8,
      height: 0.8,
      emoji: '🥓',
      desc: '참나무 훈연으로 바삭하게 구운 두툼한 크리스피 베이컨',
      layerClass: 'w-56 sm:w-64 h-3.5 bg-gradient-to-r from-rose-700 via-red-600 to-rose-700 rounded-full shadow-sm'
    },
    {
      id: 'top_egg',
      name: '골든 반숙 계란후라이',
      category: 'topping',
      price: 1200,
      kcal: 90,
      protein: 6,
      height: 1.0,
      emoji: '🍳',
      desc: '톡 터지는 촉촉한 노른자가 패티와 조화를 이루는 계란후라이',
      layerClass: 'w-48 sm:w-56 h-4 bg-white rounded-full border-b-2 border-amber-300 shadow-sm'
    },
    {
      id: 'top_onion',
      name: '크리스피 어니언링',
      category: 'topping',
      price: 1000,
      kcal: 130,
      protein: 2,
      height: 1.2,
      emoji: '🧅',
      desc: '황금빛 튀김옷으로 감싼 바삭한 단맛의 어니언링',
      layerClass: 'w-48 sm:w-56 h-4 bg-amber-600 rounded-full border-2 border-amber-300 shadow-sm'
    },
    {
      id: 'top_lettuce',
      name: '프릴 양상추',
      category: 'topping',
      price: 500,
      kcal: 15,
      protein: 1,
      height: 0.8,
      emoji: '🥬',
      desc: '당일 수확한 아삭아삭한 신선 로컬 그린 프릴 양상추',
      layerClass: 'w-60 sm:w-68 h-4 bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500 rounded-full shadow-sm'
    },
    {
      id: 'top_tomato',
      name: '완숙 슬라이스 토마토',
      category: 'topping',
      price: 700,
      kcal: 20,
      protein: 1,
      height: 0.7,
      emoji: '🍅',
      desc: '새콤달콤 과즙이 입안을 개운하게 씻어주는 레드 토마토',
      layerClass: 'w-48 sm:w-56 h-3.5 bg-red-500 rounded-lg border-b-2 border-red-700 shadow-sm'
    },
    {
      id: 'top_pickle',
      name: '아삭한 딜 피클',
      category: 'topping',
      price: 500,
      kcal: 10,
      protein: 0,
      height: 0.5,
      emoji: '🥒',
      desc: '상큼하고 아삭한 식감으로 버거의 느끼함을 싹 잡아주는 정통 딜 피클',
      layerClass: 'w-44 sm:w-52 h-2.5 bg-lime-600 rounded-full shadow-sm'
    },
    {
      id: 'top_jalapeno',
      name: '매콤 할라피뇨',
      category: 'topping',
      price: 600,
      kcal: 15,
      protein: 0,
      height: 0.5,
      emoji: '🫑',
      desc: '기름진 풍미를 싹 잡아주는 매콤새콤 멕시칸 고추 피클',
      layerClass: 'w-44 sm:w-52 h-2.5 bg-lime-700 rounded-full shadow-sm'
    },
    {
      id: 'top_mushroom',
      name: '그릴드 양송이 버섯',
      category: 'topping',
      price: 1200,
      kcal: 45,
      protein: 3,
      height: 0.8,
      emoji: '🍄',
      desc: '버터와 허브를 둘러 직화로 구워낸 쫄깃한 양송이',
      layerClass: 'w-48 sm:w-54 h-3 bg-stone-600 rounded-full border-b border-stone-800'
    },
    {
      id: 'top_pineapple',
      name: '캐러멜라이징 파인애플',
      category: 'topping',
      price: 900,
      kcal: 50,
      protein: 0.5,
      height: 0.8,
      emoji: '🍍',
      desc: '그릴 자국이 선명한 달콤 쥬시 하와이안 파인애플',
      layerClass: 'w-48 sm:w-54 h-3.5 bg-amber-300 rounded-full border border-amber-500'
    }
  ],
  sauce: [
    {
      id: 'sauce_ketchup',
      name: '클래식 토마토 케찹',
      category: 'sauce',
      price: 300,
      kcal: 45,
      protein: 0,
      height: 0.3,
      emoji: '🥫',
      desc: '새콤달콤 잘 익은 토마토로 만든 햄버거의 영원한 기본 클래식 케찹',
      layerClass: 'w-48 sm:w-54 h-2 bg-red-600 rounded-full shadow-sm'
    },
    {
      id: 'sauce_bbq',
      name: '스모키 바비큐 소스',
      category: 'sauce',
      price: 500,
      kcal: 60,
      protein: 0,
      height: 0.3,
      emoji: '🍯',
      desc: '깊은 훈연향과 캐러멜 단맛의 정통 텍사스 BBQ 소스',
      layerClass: 'w-48 sm:w-54 h-2 bg-amber-950 rounded-full'
    },
    {
      id: 'sauce_truffle',
      name: '트러플 마요 소스',
      category: 'sauce',
      price: 600,
      kcal: 80,
      protein: 0,
      height: 0.3,
      emoji: '✨',
      desc: '송로버섯 오일의 은은한 향이 감도는 시그니처 화이트 소스',
      layerClass: 'w-48 sm:w-54 h-2 bg-amber-100 rounded-full shadow-sm'
    },
    {
      id: 'sauce_spicy',
      name: '불닭 스파이시 소스',
      category: 'sauce',
      price: 500,
      kcal: 65,
      protein: 0,
      height: 0.3,
      emoji: '🔥',
      desc: '스트레스를 한 방에 날려주는 극강의 화끈한 매운맛',
      layerClass: 'w-48 sm:w-54 h-2 bg-red-600 rounded-full'
    },
    {
      id: 'sauce_ranch',
      name: '갈릭 허브 렌치',
      category: 'sauce',
      price: 500,
      kcal: 75,
      protein: 0,
      height: 0.3,
      emoji: '🧄',
      desc: '구운 마늘과 딜 허브가 만난 부드러운 산뜻함',
      layerClass: 'w-48 sm:w-54 h-2 bg-emerald-100 rounded-full'
    }
  ]
};

export const INGREDIENT_LOOKUP: Record<string, Ingredient> = {};
Object.values(INGREDIENTS_DB).flat().forEach(item => {
  INGREDIENT_LOOKUP[item.id] = item;
});

export const PRESET_RECIPES: PresetRecipe[] = [
  {
    id: 'preset_classic',
    name: '클래식 아메리칸 더블치즈',
    subtitle: 'Classic American Double Smash',
    description: '황금 브리오슈 번 사이로 스매쉬드 앵거스 비프 2장과 진한 체다 치즈가 녹아내리는 정통 미국식 수제버거',
    bunId: 'bun_brioche',
    layers: ['patty_beef', 'cheese_cheddar', 'patty_beef', 'cheese_cheddar', 'top_bacon', 'top_lettuce', 'top_tomato', 'sauce_bbq'],
    kcal: 1095,
    protein: 66,
    price: 14700,
    tag: '👑 시그니처 1위',
    badgeColor: 'border-brand-yellow text-brand-yellow bg-brand-yellow/10'
  },
  {
    id: 'preset_protein',
    name: '헬스장 관장님 프로틴 몬스터',
    subtitle: 'Gym Monster Pro-Builder',
    description: '탄수화물을 줄이고 오징어먹물 번에 앵거스 비프 2장 + 크리스피 치킨 패티 + 더블 계란후라이로 단백질 88g 달성',
    bunId: 'bun_squid',
    layers: ['patty_beef', 'patty_beef', 'patty_chicken', 'cheese_mozza', 'top_egg', 'top_egg', 'sauce_ranch'],
    kcal: 1320,
    protein: 88,
    price: 16900,
    tag: '💪 단백질 폭탄',
    badgeColor: 'border-brand-green text-brand-green bg-brand-green/10'
  },
  {
    id: 'preset_spicy',
    name: '시험기간 스트레스 폭격기',
    subtitle: 'Finals Exam Stress Buster',
    description: '탱글 통새우 패티와 치킨 패티의 환상 조합에 할라피뇨 더블 + 불닭 스파이시 소스로 속 시원한 매운맛',
    bunId: 'bun_brioche',
    layers: ['patty_shrimp', 'patty_chicken', 'cheese_pepperjack', 'top_onion', 'top_jalapeno', 'top_jalapeno', 'sauce_spicy'],
    kcal: 985,
    protein: 43,
    price: 13400,
    tag: '🔥 맵부심 추천',
    badgeColor: 'border-brand-red text-brand-red bg-brand-red/10'
  },
  {
    id: 'preset_truffle',
    name: '성수동 힙스터 트러플 머쉬룸',
    subtitle: 'Seongsu Truffle Mushroom Craft',
    description: '블랙 오징어먹물 번, 그릴드 양송이 버섯, 스위스 모짜렐라와 깊은 향의 트러플 마요 소스가 어우러진 고급 버거',
    bunId: 'bun_squid',
    layers: ['patty_beef', 'cheese_mozza', 'top_mushroom', 'top_bacon', 'top_lettuce', 'sauce_truffle'],
    kcal: 865,
    protein: 48,
    price: 12500,
    tag: '✨ 풍미 가득',
    badgeColor: 'border-purple-400 text-purple-300 bg-purple-500/10'
  }
];

export const PRICING_DATA: { single: PricingPlan[]; sub: PricingPlan[] } = {
  single: [
    {
      id: 'plan_solo',
      badge: 'SOLO BITE',
      title: '버거 단품 라이트 팩',
      price: 0,
      unit: '추가 금액 없음',
      kcal: 0,
      pro: 0,
      desc: '위 빌더에서 조립한 나만의 수제버거 단품만 깔끔하게 즐기는 기본 구성',
      features: ['커스텀 수제버거 1개', '실시간 영양 분석 리포트 티켓', '감열지 아날로그 영수증 발급', '매장 픽업 / 즉시 조리'],
      accent: 'border-white/10',
      btnText: '빌더로 이동해 조립하기'
    },
    {
      id: 'plan_combo',
      badge: 'MOST POPULAR',
      title: '시그니처 프라이 & 탄산 세트',
      price: 4500,
      unit: '+ 1회 세트 추가',
      kcal: 420,
      pro: 5,
      desc: '바삭한 케이준 감자튀김(트러플/치즈 시즈닝)과 얼음 가득 제로 음료 세트',
      features: ['트러플 or 치즈 케이준 프라이 (M)', '얼음 가득 제로콜라 / 스프라이트', '스택랩 특제 디핑소스 1종 무료', '감열지 영수증 사이드 각인'],
      accent: 'border-brand-yellow shadow-lg shadow-brand-yellow/10',
      btnText: '장바구니에 세트 업그레이드 담기'
    },
    {
      id: 'plan_shake',
      badge: 'BULK-UP PACK',
      title: '바닐라 프로틴 쉐이크 & 어니언 팩',
      price: 6900,
      unit: '+ 프리미엄 세트 추가',
      kcal: 580,
      pro: 24,
      desc: '운동 후 단백질 보충과 속세의 맛을 동시에 잡는 수제 쉐이크 프리미엄 팩',
      features: ['밀크 프로틴 쉐이크 (순수 단백질 20g)', '통양파 크리스피 어니언링 6조각', '할라피뇨 & 갈릭 디핑소스 2종', '운동 후 즉시 영양 흡수'],
      accent: 'border-brand-green/60 shadow-lg shadow-brand-green/10',
      btnText: '장바구니에 프로틴 세트 담기'
    }
  ],
  sub: [
    {
      id: 'sub_starter',
      badge: 'CAMPUS LITE',
      title: '주 1회 버거 수혈 패스 (월 4회)',
      price: 34900,
      unit: '/ 월 (정상가 대비 20% 할인)',
      kcal: 3200,
      pro: 180,
      desc: '매주 공강 시간마다 원하는 커스텀 버거를 무료로 조립해 먹는 실속 학기권',
      features: ['월 4회 모든 커스텀 버거 무료 조립', '패티 2장까지 추가 금액 완전 무료', '제로 탄산음료 매회 무료 제공', '모바일 모바일 패스 발급'],
      accent: 'border-white/10',
      btnText: '월간 라이트 패스 장바구니 담기'
    },
    {
      id: 'sub_pro',
      badge: 'BEST CAMPUS PASS',
      title: '프로틴 & 밤샘 올인원 패스 (월 8회)',
      price: 64000,
      unit: '/ 월 (회당 8,000원꼴)',
      kcal: 6800,
      pro: 420,
      desc: '시험기간과 헬스 식단을 동시에 책임지는 대학생 인기 1위 정기 구독권',
      features: ['월 8회 커스텀 버거 + 프라이 세트 무료', '프로틴 쉐이크 무료 업그레이드 4회', '동반 친구 30% 즉시 할인 쿠폰 증정', '영수증 상단 VIP 네임 각인'],
      accent: 'border-brand-yellow shadow-xl shadow-brand-yellow/15',
      btnText: '올인원 캠퍼스 패스 장바구니 담기'
    },
    {
      id: 'sub_vip',
      badge: 'LAB MASTER VIP',
      title: '스택 랩 무제한 마스터 클럽',
      price: 99000,
      unit: '/ 월 (1일 1버거 가능)',
      kcal: 15000,
      pro: 900,
      desc: '버거에 진심인 마니아를 위한 최상위 멤버십. 전 메뉴 토핑 무제한 오픈!',
      features: ['매일 1회 커스텀 버거 조립 가능 (월 최대 30회)', '비프/치킨/새우 패티 무제한 스택 허용', '스택 랩 한정판 굿즈 티셔츠 증정', '영수증 상단 골드 VIP 엠블럼'],
      accent: 'border-brand-red/60 shadow-xl shadow-brand-red/15',
      btnText: 'VIP 마스터 패스 장바구니 담기'
    }
  ]
};
