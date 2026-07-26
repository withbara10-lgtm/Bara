import { ReadingLog, GoogleSheetConfig, Notice } from '../types';

const LOGS_STORAGE_KEY = 'class_reading_logs_v1';
const GOOGLE_CONFIG_KEY = 'google_sheet_config_v1';
const NOTICES_STORAGE_KEY = 'class_notices_v1';

export const INITIAL_SEED_LOGS: ReadingLog[] = [
  {
    id: 'seed-1',
    grade: 4,
    classNum: 1,
    studentName: '김민준',
    bookTitle: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    publisher: '열린책들',
    readDate: '2026-07-20',
    plotSummary: '비행사가 사막에 불시착하여 만난 소행성 B612에서 온 어린 왕자의 이야기입니다. 어린 왕자는 장미꽃과의 오해로 여행을 떠나 여러 행성을 방문하고 지구에서 여우를 만나며 소중한 의미를 배우게 됩니다.',
    impression: '여우가 한 말 중 "마음으로 보아야만 잘 볼 수 있다. 가장 중요한 것은 눈에 보이지 않는다"라는 구절이 가슴에 크게 와닿았습니다. 내 주변의 친구들과 가족의 소중함을 다시 한번 생각해보게 되었습니다.',
    category: '문학',
    rating: 5,
    createdAt: '2026-07-20T10:30:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-2',
    grade: 4,
    classNum: 1,
    studentName: '이서연',
    bookTitle: '모모',
    author: '미하엘 엔데',
    publisher: '비룡소',
    readDate: '2026-07-22',
    plotSummary: '사람들의 시간을 빼앗는 회색 신사들에 맞서 시간을 되찾기 위해 용기를 내는 특별한 소녀 모모의 이야기입니다. 모모는 경청하는 능력이 있어서 사람들의 마음을 치유해 줍니다.',
    impression: '남의 말을 정성껏 들어주는 것이 얼마나 큰 힘이 되는지 알게 되었습니다. 나도 친구들의 이야기를 귀담아들어 주는 따뜻한 들음의 친구가 되어야겠다고 다짐했습니다.',
    category: '문학',
    rating: 5,
    createdAt: '2026-07-22T14:15:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-3',
    grade: 4,
    classNum: 1,
    studentName: '박도윤',
    bookTitle: '자전거 도둑',
    author: '박완서',
    publisher: '다림',
    readDate: '2026-07-18',
    plotSummary: '청계천 상회에서 일하는 수남이가 자전거를 타고 배달하다가 차를 긁힌 후, 주인아저씨와 자전거를 두고 일어나는 사건을 통해 도덕적 갈등과 정직함에 대해 그려낸 이야기입니다.',
    impression: '수남이가 바람 부는 날 느꼈던 양심의 가책과 갈등이 인상적이었습니다. 양심을 지키는 정직한 삶이 얼마나 가치 있는지 배울 수 있었습니다.',
    category: '문학',
    rating: 4,
    createdAt: '2026-07-18T09:40:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-4',
    grade: 4,
    classNum: 1,
    studentName: '김민준',
    bookTitle: '파브르 곤충기',
    author: '장 앙리 파브르',
    publisher: '웅진주니어',
    readDate: '2026-07-25',
    plotSummary: '왕쇠똥구리, 쇠똥구리, 매미, 사마귀 등 다양한 곤충들의 생태와 행동을 관찰한 인내심과 사랑이 가득 담긴 과학 관찰 기록집입니다.',
    impression: '곤충 하나하나에도 진지한 삶의 노력이 담겨 있다는 점이 신기했습니다. 집 근처 공원에서 관찰한 개미들을 더 아끼고 눈여겨보게 되었습니다.',
    category: '과학/IT',
    rating: 5,
    createdAt: '2026-07-25T11:20:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-5',
    grade: 4,
    classNum: 2,
    studentName: '최하은',
    bookTitle: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의의자',
    readDate: '2026-07-19',
    plotSummary: '청파동 골목의 작은 편의점에서 야간 알바생 독고 씨와 다양한 방문객들이 서로의 상처를 보듬고 이웃의 따뜻한 온기를 나누는 소설입니다.',
    impression: '서로 다른 사람들이 매일 스쳐 지나가며 나누는 따뜻한 대화와 친절이 세상을 얼마나 밝게 만드는지 느꼈습니다.',
    category: '문학',
    rating: 5,
    createdAt: '2026-07-19T16:50:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-6',
    grade: 5,
    classNum: 1,
    studentName: '정예준',
    bookTitle: '10대를 위한 정의란 무엇인가',
    author: '마이클 샌델',
    publisher: '아이세움',
    readDate: '2026-07-21',
    plotSummary: '공동체주의, 공리주의, 자유주의 등 올바른 사회적 선택과 정의에 대한 철학적 질문들을 다양한 사사로운 사례를 통해 쉽게 풀어쓴 책입니다.',
    impression: '무엇이 정의롭고 올바른 행동인지 선택하는 것은 쉽지 않지만, 타인의 입장과 공공의 이익을 다각도로 깊이 고민하는 자세가 필요함을 알았습니다.',
    category: '인문/사회',
    rating: 4,
    createdAt: '2026-07-21T13:10:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-7',
    grade: 4,
    classNum: 1,
    studentName: '이서연',
    bookTitle: '이상한 과자가게 전천당 1',
    author: '히로시마 레이코',
    publisher: '길벗스쿨',
    readDate: '2026-07-24',
    plotSummary: '행운을 잡은 손님에게만 보이는 가게 전천당에서 주인 베니코가 파는 신기한 과자들과 그 과자를 먹은 손님들의 선택과 과보 이야기입니다.',
    impression: '과자를 사용할 때 주의사항을 지키는 정직한 마음이 중요하다는 점이 상상력 넘치는 스토리와 함께 펼쳐져 손에서 놓을 수 없었습니다.',
    category: '문학',
    rating: 5,
    createdAt: '2026-07-24T15:00:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-8',
    grade: 5,
    classNum: 2,
    studentName: '강지호',
    bookTitle: '지구에서 한아뿐',
    author: '정세랑',
    publisher: '난다',
    readDate: '2026-07-23',
    plotSummary: '의류 리폼 디자이너 한아와 2만 광년 떨어진 곳에서 한아를 사랑해 찾아온 우주인 경민이의 아름답고 무해한 환경 친화적 로맨틱 SF 스토리입니다.',
    impression: '지구의 자원과 재활용, 지구 환경의 소중함을 따뜻한 이야기 속에서 되새겨보는 유익하고 기분 좋은 시간이었습니다.',
    category: '과학/IT',
    rating: 5,
    createdAt: '2026-07-23T18:20:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-9',
    grade: 4,
    classNum: 1,
    studentName: '윤아린',
    bookTitle: '몽실언니',
    author: '권정생',
    publisher: '창비',
    readDate: '2026-07-15',
    plotSummary: '한국전쟁과 어려운 시대를 살아가며 동생들을 지키고 사랑으로 보듬은 몽실언니의 감동적이고 가슴 뭉클한 삶의 이야기입니다.',
    impression: '힘든 시련 속에서도 결코 남을 원망하지 않고 따스한 마음을 잃지 않은 몽실언니의 용기가 참 존경스러웠습니다.',
    category: '문학',
    rating: 5,
    createdAt: '2026-07-15T10:00:00.000Z',
    status: 'approved',
  },
  {
    id: 'seed-10',
    grade: 6,
    classNum: 1,
    studentName: '송현우',
    bookTitle: '코스모스 (청소년판)',
    author: '칼 세이건',
    publisher: '사이언스북스',
    readDate: '2026-07-24',
    plotSummary: '우주의 탄생부터 광활한 은하계, 별의 일생, 지구와 인류의 역사 및 미래에 대한 과학적 통찰과 감동을 전해주는 도서입니다.',
    impression: '우주의 방대함 앞에서 인류가 하나의 지구라는 작고 소중한 오아시스를 함께 지켜나가야 한다는 창백한 푸른 점의 깨달음이 기억에 남습니다.',
    category: '과학/IT',
    rating: 5,
    createdAt: '2026-07-24T20:10:00.000Z',
    status: 'approved',
  }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n-1',
    title: '📢 7월 여름방학 맞이 독서 골든벨 및 이달의 독서왕 안내',
    content: '이번 달 가장 성실하게 독서기록장을 작성한 학생 Top 3에게는 학급 문화상품권과 명예의 전당 인증서가 수여됩니다! 책 읽고 생각의 키를 키워봐요!',
    date: '2026-07-01',
    isImportant: true,
  },
  {
    id: 'n-2',
    title: '📖 독서기록 작성 시 꿀팁!',
    content: '줄거리만 나열하기보다는 책을 읽고 내 생각이나 다짐, 가장 감동적인 구절을 2~3줄 이상 꼭 작성해보세요.',
    date: '2026-07-10',
    isImportant: false,
  },
];

export function getStoredLogs(): ReadingLog[] {
  try {
    const data = localStorage.getItem(LOGS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(INITIAL_SEED_LOGS));
      return INITIAL_SEED_LOGS;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse stored logs:', e);
    return INITIAL_SEED_LOGS;
  }
}

export function saveStoredLogs(logs: ReadingLog[]): void {
  try {
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save stored logs:', e);
  }
}

export function getStoredConfig(): GoogleSheetConfig {
  try {
    const data = localStorage.getItem(GOOGLE_CONFIG_KEY);
    if (!data) {
      return { webAppUrl: '', isEnabled: false };
    }
    return JSON.parse(data);
  } catch (e) {
    return { webAppUrl: '', isEnabled: false };
  }
}

export function saveStoredConfig(config: GoogleSheetConfig): void {
  try {
    localStorage.setItem(GOOGLE_CONFIG_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save google config:', e);
  }
}

export function getStoredNotices(): Notice[] {
  try {
    const data = localStorage.getItem(NOTICES_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(NOTICES_STORAGE_KEY, JSON.stringify(INITIAL_NOTICES));
      return INITIAL_NOTICES;
    }
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_NOTICES;
  }
}

export function saveStoredNotices(notices: Notice[]): void {
  try {
    localStorage.setItem(NOTICES_STORAGE_KEY, JSON.stringify(notices));
  } catch (e) {
    console.error('Failed to save notices:', e);
  }
}

// Google Sheets Sync Helper
export async function postLogToGoogleSheets(log: ReadingLog, webAppUrl: string): Promise<boolean> {
  if (!webAppUrl || !webAppUrl.startsWith('http')) return false;

  try {
    // Apps Script web apps often handle standard POST
    const response = await fetch(webAppUrl, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(log),
    });

    if (response.ok) {
      return true;
    }
  } catch (error) {
    console.warn('CORS or network restriction on direct fetch, trying fallback post mode:', error);
    try {
      // no-cors mode fallback to allow POST delivery to Apps Script without throwing standard CORS exception
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(log),
      });
      return true;
    } catch (e) {
      console.error('Failed to post to Google Apps Script:', e);
    }
  }
  return false;
}

export async function fetchLogsFromGoogleSheets(webAppUrl: string): Promise<ReadingLog[] | null> {
  if (!webAppUrl || !webAppUrl.startsWith('http')) return null;

  try {
    const response = await fetch(webAppUrl, { method: 'GET' });
    if (!response.ok) return null;
    const json = await response.json();
    if (json.status === 'success' && Array.isArray(json.logs)) {
      return json.logs;
    }
  } catch (error) {
    console.error('Failed to fetch from Google Sheets:', error);
  }
  return null;
}

export function exportLogsToCSV(logs: ReadingLog[]): void {
  const headers = ['ID', '학년', '반', '이름', '도서명', '지은이', '출판사', '독서일자', '줄거리', '소감', '장르', '별점', '작성일시', '상태'];
  
  const rows = logs.map(l => [
    l.id,
    l.grade,
    l.classNum,
    `"${l.studentName.replace(/"/g, '""')}"`,
    `"${l.bookTitle.replace(/"/g, '""')}"`,
    `"${l.author.replace(/"/g, '""')}"`,
    `"${l.publisher.replace(/"/g, '""')}"`,
    l.readDate,
    `"${l.plotSummary.replace(/"/g, '""')}"`,
    `"${l.impression.replace(/"/g, '""')}"`,
    l.category,
    l.rating,
    l.createdAt,
    l.status === 'approved' ? '승인됨' : '대기중'
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `독서기록장_전체데이터_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportLogsToJSON(logs: ReadingLog[]): void {
  const jsonContent = JSON.stringify(logs, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `독서기록장_백업_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
