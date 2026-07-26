export interface ReadingQuote {
  id: string;
  quote: string;
  author: string;
  book?: string;
  bgGradient: string;
  tag: string;
}

export const READING_QUOTES: ReadingQuote[] = [
  {
    id: 'q1',
    quote: '독서란 마음의 눈을 뜨게 하고 생각의 날개를 달아주는 여정이다.',
    author: '찰스 엘리엇 (Charles William Eliot)',
    book: '인생과 책',
    bgGradient: 'from-amber-900 via-stone-800 to-indigo-950',
    tag: '생각의 날개',
  },
  {
    id: 'q2',
    quote: '책이 없는 방은 영혼이 없는 몸과 같다.',
    author: '마르쿠스 툴리우스 키케로 (Cicero)',
    book: '고전 철학',
    bgGradient: 'from-emerald-950 via-slate-900 to-indigo-950',
    tag: '마음의 양식',
  },
  {
    id: 'q3',
    quote: '나는 천국이 일종의 도서관 같은 곳일 것이라고 항상 상상해 왔다.',
    author: '호르헤 루이스 보르헤스 (Jorge Luis Borges)',
    book: '픽션들',
    bgGradient: 'from-indigo-950 via-slate-900 to-amber-950',
    tag: '지혜의 서가',
  },
  {
    id: 'q4',
    quote: '좋은 책을 읽는 것은 지난 몇 세기 동안 가장 훌륭한 사람들과 대화를 나누는 것과 같다.',
    author: '르네 데카르트 (René Descartes)',
    book: '방법서설',
    bgGradient: 'from-stone-900 via-amber-950 to-indigo-950',
    tag: '시간의 대화',
  },
  {
    id: 'q5',
    quote: '하루라도 책을 읽지 않으면 입안에 가시가 돋는다.',
    author: '안중근 의사 (An Jung-geun)',
    book: '유묵 (遺墨)',
    bgGradient: 'from-slate-900 via-indigo-950 to-rose-950',
    tag: '독서의 다짐',
  },
  {
    id: 'q6',
    quote: '책 한 권을 펼치는 순간, 세상에서 가장 놀라운 모험이 시작된다.',
    author: '버클리 사범대학 독서명언',
    book: '어린이 독서',
    bgGradient: 'from-teal-950 via-slate-900 to-amber-950',
    tag: '모험의 시작',
  }
];

export interface RecommendedBook {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: string;
  rating: number;
  description: string;
  recommendedGrade: string;
  coverColor: string;
  badge: string;
}

export const RECOMMENDED_BOOKS: RecommendedBook[] = [
  {
    id: 'rec-1',
    title: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    publisher: '열린책들',
    category: '문학/고전',
    rating: 5,
    description: '눈에 보이지 않는 마음의 소중함과 진짜 우정을 깨닫게 해주는 영원한 필독서',
    recommendedGrade: '全 학년',
    coverColor: 'from-indigo-600 to-blue-800',
    badge: '🏆 스테디셀러 1위',
  },
  {
    id: 'rec-2',
    title: '모모',
    author: '미하엘 엔데',
    publisher: '비룡소',
    category: '문학/동화',
    rating: 5,
    description: '빼앗긴 시간을 되찾고 귀 기울여 듣는 따뜻한 마음을 전해주는 아름다운 모험 이야기',
    recommendedGrade: '3~6학년',
    coverColor: 'from-amber-600 to-rose-800',
    badge: '⭐ 교사 추천 1위',
  },
  {
    id: 'rec-3',
    title: '파브르 곤충기',
    author: '장 앙리 파브르',
    publisher: '웅진주니어',
    category: '과학/탐구',
    rating: 5,
    description: '곤충들의 신비로운 생태와 끈기 있는 관찰 정신을 배우는 과학 탐구 필독서',
    recommendedGrade: '4~6학년',
    coverColor: 'from-emerald-600 to-teal-800',
    badge: '🌱 과학 필독서',
  },
  {
    id: 'rec-4',
    title: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의의자',
    category: '현대문학',
    rating: 5,
    description: '이웃 간의 소소한 온기와 다정한 말 한마디가 주는 마음 치유 소설',
    recommendedGrade: '5~6학년',
    coverColor: 'from-purple-600 to-indigo-900',
    badge: '🔥 인기 급상승',
  },
];
