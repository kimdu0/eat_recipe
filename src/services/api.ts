import { format } from '../utils/date';

export type SourceKind = 'video' | 'blog' | 'text';

export interface NotificationPrefs {
  push: boolean;
  email: boolean;
  updates: boolean;
}

export interface UserProfile {
  id: string;
  nickname: string;
  email: string;
  avatar: string;
  isPremium: boolean;
  joinDate: string;
  recipesCreated: number;
  recipesLiked: number;
  selectedStores: string[];
  selectedServices: string[];
  notifications: NotificationPrefs;
  ingredients: string[];
}

interface UserRecord extends UserProfile {
  password: string;
}

export interface AuthResponse {
  user: UserProfile;
}

export interface OriginalIngredient {
  name: string;
  amount: string;
  available: boolean;
}

export interface AdaptedIngredient {
  name: string;
  amount: string;
  substitute: string | null;
  similarity: number;
  note?: string;
  available: boolean;
}

export interface Adjustment {
  type: 'increase' | 'decrease' | 'add';
  ingredient: string;
  amount: string;
  reason: string;
}

export interface ShoppingStore {
  name: string;
  price: number;
  product: string;
}

export interface ShoppingItem {
  name: string;
  amount: string;
  stores: ShoppingStore[];
}

export interface RecipeAnalysis {
  id: string;
  sourceTitle: string;
  input: string;
  inputType: 'url' | 'text';
  sourceKind: SourceKind;
  similarity: number;
  original: {
    title: string;
    servings: number;
    totalTime: string;
    difficulty: string;
    ingredients: OriginalIngredient[];
    steps: string[];
  };
  adapted: {
    title: string;
    servings: number;
    totalTime: string;
    difficulty: string;
    ingredients: AdaptedIngredient[];
    steps: string[];
    adjustments: Adjustment[];
    summary: string;
  };
  shoppingList: ShoppingItem[];
  community: {
    totalUsers: number;
    averageSimilarity: number;
  };
  createdAt: string;
}

export interface AnalysisSummary {
  id: string;
  title: string;
  createdAt: string;
}

interface DB {
  users: UserRecord[];
  sessionUserId?: string;
  analyses: RecipeAnalysis[];
}

interface RecipeTemplate {
  key: string;
  matchers: string[];
  originalTitle: string;
  adaptedTitle: string;
  servings: number;
  totalTime: string;
  difficulty: string;
  ingredients: {
    name: string;
    amount: string;
    alternatives?: {
      name: string;
      similarity: number;
      adjustments?: Adjustment[];
      note?: string;
    }[];
  }[];
  steps: string[];
  community: {
    totalUsers: number;
    averageSimilarity: number;
  };
}

const STORAGE_KEY = 'eatneun:db:v1';

const defaultUser: UserRecord = {
  id: createId(),
  nickname: '요리왕김요리',
  email: 'demo@eatneun.com',
  password: 'demo1234',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
  isPremium: true,
  joinDate: '2024.08.15',
  recipesCreated: 2,
  recipesLiked: 156,
  selectedStores: ['cu', 'emart'],
  selectedServices: ['coupang'],
  notifications: { push: true, email: false, updates: true },
  ingredients: [
    '스파게티',
    '베이컨',
    '계란',
    '파마산 치즈',
    '후추',
    '소금',
    '양파',
    '마늘',
    '토마토',
    '올리브유',
  ],
};

const defaultDB: DB = {
  users: [defaultUser],
  sessionUserId: undefined,
  analyses: [],
};

function cloneValue<T>(value: T): T {
  if (typeof structuredClone !== 'undefined') {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

const storeCatalog: Record<
  string,
  { name: string; baseMultiplier: number }
> = {
  cu: { name: 'CU', baseMultiplier: 1.05 },
  gs25: { name: 'GS25', baseMultiplier: 1 },
  seven: { name: '세븐일레븐', baseMultiplier: 0.98 },
  emart24: { name: '이마트24', baseMultiplier: 0.96 },
  emart: { name: '이마트', baseMultiplier: 0.92 },
  homeplus: { name: '홈플러스', baseMultiplier: 0.9 },
  lottemart: { name: '롯데마트', baseMultiplier: 0.95 },
};

const recipeTemplates: RecipeTemplate[] = [
  {
    key: 'carbonara',
    matchers: ['까르보', 'carbonara', '카르보나라', '파스타'],
    originalTitle: '정통 까르보나라',
    adaptedTitle: '오늘의 까르보나라',
    servings: 2,
    totalTime: '25분',
    difficulty: '중급',
    ingredients: [
      { name: '스파게티', amount: '200g' },
      {
        name: '관찰레',
        amount: '120g',
        alternatives: [
          {
            name: '베이컨',
            similarity: 81,
            adjustments: [
              {
                type: 'decrease',
                ingredient: '소금',
                amount: '-0.3g/1인분',
                reason: '염도 조절',
              },
            ],
            note: '기름이 충분히 나올 때까지 2분 더 볶아주세요',
          },
        ],
      },
      {
        name: '페코리노 로마노',
        amount: '50g',
        alternatives: [
          {
            name: '파마산 치즈',
            similarity: 78,
            adjustments: [
              {
                type: 'increase',
                ingredient: '치즈',
                amount: '+10%',
                reason: '풍미 보완',
              },
            ],
          },
        ],
      },
      {
        name: '달걀 노른자',
        amount: '3개',
        alternatives: [
          {
            name: '달걀 전체',
            similarity: 65,
            adjustments: [
              {
                type: 'increase',
                ingredient: '조리시간',
                amount: '+1분',
                reason: '스크램블 방지',
              },
            ],
          },
        ],
      },
      { name: '후추', amount: '적당량' },
      { name: '소금', amount: '적당량' },
    ],
    steps: [
      '큰 냄비에 물을 끓이고 소금을 넣습니다',
      '관찰레(또는 베이컨)를 작은 조각으로 잘라 바삭하게 볶습니다',
      '달걀과 치즈를 섞어 크림을 만듭니다',
      '스파게티를 알덴테로 삶고 면수를 조금 남겨둡니다',
      '파스타를 팬에 넣고 불을 끈 뒤 달걀 혼합물을 섞어 유화합니다',
      '후추를 넉넉히 뿌려 마무리합니다',
    ],
    community: { totalUsers: 1247, averageSimilarity: 79 },
  },
  {
    key: 'kimchi',
    matchers: ['김치', 'kimchi', '찌개'],
    originalTitle: '정통 김치찌개',
    adaptedTitle: '집밥 김치찌개',
    servings: 3,
    totalTime: '30분',
    difficulty: '초급',
    ingredients: [
      { name: '신김치', amount: '300g' },
      {
        name: '돼지고기 목살',
        amount: '200g',
        alternatives: [
          {
            name: '참치캔',
            similarity: 68,
            adjustments: [
              {
                type: 'decrease',
                ingredient: '소금',
                amount: '-0.5g',
                reason: '참치 간 조절',
              },
            ],
            note: '참치 기름을 한 큰술 사용하면 감칠맛이 올라가요',
          },
          {
            name: '베이컨',
            similarity: 60,
            adjustments: [
              {
                type: 'increase',
                ingredient: '김치',
                amount: '+10g',
                reason: '훈제향 밸런스',
              },
            ],
          },
        ],
      },
      { name: '두부', amount: '150g' },
      { name: '대파', amount: '1대' },
      { name: '양파', amount: '1/2개' },
      { name: '고춧가루', amount: '1큰술' },
      { name: '된장', amount: '1작은술' },
    ],
    steps: [
      '김치를 먹기 좋은 크기로 썬 뒤 볶아 산미를 줄입니다',
      '고기를 넣고 겉면이 익을 때까지 볶아 풍미를 냅니다',
      '물(또는 육수)을 붓고 끓입니다',
      '된장, 고춧가루로 간을 맞춥니다',
      '두부와 대파를 넣고 약불에서 더 끓입니다',
    ],
    community: { totalUsers: 2012, averageSimilarity: 74 },
  },
  {
    key: 'margarita',
    matchers: ['마가리타', 'margarita', '칵테일'],
    originalTitle: '클래식 마가리타',
    adaptedTitle: '홈텐딩 마가리타',
    servings: 1,
    totalTime: '10분',
    difficulty: '초급',
    ingredients: [
      { name: '데킬라', amount: '45ml' },
      {
        name: '트리플섹',
        amount: '30ml',
        alternatives: [
          {
            name: '오렌지 마멀레이드',
            similarity: 64,
            adjustments: [
              {
                type: 'add',
                ingredient: '설탕',
                amount: '1작은술',
                reason: '단맛 보정',
              },
            ],
            note: '마멀레이드는 따뜻한 물에 풀어 사용하세요',
          },
        ],
      },
      {
        name: '라임주스',
        amount: '25ml',
        alternatives: [
          {
            name: '레몬주스',
            similarity: 70,
            adjustments: [
              {
                type: 'decrease',
                ingredient: '단맛',
                amount: '-0.5작은술',
                reason: '산미 밸런스',
              },
            ],
          },
        ],
      },
      { name: '얼음', amount: '컵 가득' },
    ],
    steps: [
      '셰이커에 모든 재료와 얼음을 넣습니다',
      '차갑게 흔든 뒤 잔에 따릅니다',
      '라임 또는 레몬 조각으로 장식합니다',
    ],
    community: { totalUsers: 876, averageSimilarity: 72 },
  },
];

function ensureDB(): DB {
  if (typeof localStorage === 'undefined') {
    return cloneValue(defaultDB);
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDB));
    return cloneValue(defaultDB);
  }

  try {
    const parsed = JSON.parse(stored) as DB;
    if (!parsed.users || !Array.isArray(parsed.users)) {
      throw new Error('Invalid DB');
    }
    return parsed;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDB));
    return cloneValue(defaultDB);
  }
}

function saveDB(db: DB) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function pickUser(user: UserRecord): UserProfile {
  const { password, ...rest } = user;
  return rest;
}

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2, 10)}`;
}

function delay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalize(text: string) {
  return text.trim().toLowerCase();
}

function pickTemplate(input: string): RecipeTemplate {
  const normalized = normalize(input);
  const found = recipeTemplates.find((template) =>
    template.matchers.some((matcher) => normalized.includes(normalize(matcher)))
  );

  if (found) return found;

  return {
    key: 'custom',
    matchers: [],
    originalTitle: `${input || '나만의'} 레시피`,
    adaptedTitle: `오늘의 ${input || '레시피'}`,
    servings: 2,
    totalTime: '20분',
    difficulty: '보통',
    ingredients: [
      { name: '주재료', amount: '적당량' },
      { name: '양파', amount: '1/2개' },
      { name: '마늘', amount: '2쪽' },
    ],
    steps: [
      '재료를 손질하고 준비합니다',
      '팬을 달군 후 재료를 볶거나 끓입니다',
      '간을 맞추고 마무리합니다',
    ],
    community: { totalUsers: 312, averageSimilarity: 70 },
  };
}

function detectSourceKind(input: string, type: 'url' | 'text'): SourceKind {
  if (type === 'text') return 'text';
  const lower = input.toLowerCase();
  if (lower.includes('youtube') || lower.includes('youtu.be')) return 'video';
  if (lower.includes('blog') || lower.includes('tistory') || lower.includes('naver')) {
    return 'blog';
  }
  return 'text';
}

function toPrice(base: number, multiplier: number) {
  return Math.round(base * multiplier / 10) * 10;
}

function buildShoppingList(
  missing: { name: string; amount: string }[],
  selectedStores: string[]
): ShoppingItem[] {
  const targetStores = selectedStores.length ? selectedStores : ['gs25', 'cu'];
  return missing.map((item, idx) => {
    const basePrice = 2200 + idx * 300;
    const stores = targetStores
      .map((storeId) => storeCatalog[storeId])
      .filter(Boolean)
      .map((store) => ({
        name: store.name,
        price: toPrice(basePrice, store.baseMultiplier),
        product: `${item.name} ${item.amount}`,
      }));
    return { name: item.name, amount: item.amount, stores };
  });
}

export async function signUp({
  email,
  password,
  nickname,
}: {
  email: string;
  password: string;
  nickname: string;
}): Promise<AuthResponse> {
  await delay();
  const db = ensureDB();
  const exists = db.users.some((user) => normalize(user.email) === normalize(email));
  if (exists) {
    throw new Error('이미 가입된 이메일입니다');
  }

  const now = new Date();
  const newUser: UserRecord = {
    id: createId(),
    email,
    password,
    nickname: nickname || email.split('@')[0],
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(nickname || email)}`,
    isPremium: false,
    joinDate: format(now),
    recipesCreated: 0,
    recipesLiked: 0,
    selectedStores: ['cu', 'emart24'],
    selectedServices: ['coupang'],
    notifications: { push: true, email: false, updates: true },
    ingredients: ['대파', '마늘', '간장'],
  };

  db.users.push(newUser);
  db.sessionUserId = newUser.id;
  saveDB(db);

  return { user: pickUser(newUser) };
}

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  await delay();
  const db = ensureDB();
  const user = db.users.find(
    (u) => normalize(u.email) === normalize(email) && u.password === password
  );

  if (!user) {
    throw new Error('이메일 또는 비밀번호를 확인해주세요');
  }

  db.sessionUserId = user.id;
  saveDB(db);
  return { user: pickUser(user) };
}

export async function logout(): Promise<void> {
  await delay(150);
  const db = ensureDB();
  db.sessionUserId = undefined;
  saveDB(db);
}

export async function restoreSession(): Promise<AuthResponse | null> {
  await delay(150);
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  return user ? { user: pickUser(user) } : null;
}

export async function updateProfile(
  updates: Partial<Omit<UserProfile, 'id' | 'joinDate' | 'recipesCreated' | 'recipesLiked'>>
): Promise<UserProfile> {
  await delay();
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  if (!user) throw new Error('로그인이 필요합니다');

  Object.assign(user, updates);
  saveDB(db);
  return pickUser(user);
}

export async function getIngredients(): Promise<string[]> {
  await delay(100);
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  if (!user) throw new Error('로그인이 필요합니다');
  return [...user.ingredients];
}

export async function addIngredient(name: string): Promise<string[]> {
  await delay(120);
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  if (!user) throw new Error('로그인이 필요합니다');
  const trimmed = name.trim();
  if (trimmed && !user.ingredients.includes(trimmed)) {
    user.ingredients.push(trimmed);
    saveDB(db);
  }
  return [...user.ingredients];
}

export async function removeIngredient(name: string): Promise<string[]> {
  await delay(120);
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  if (!user) throw new Error('로그인이 필요합니다');
  user.ingredients = user.ingredients.filter((ing) => ing !== name);
  saveDB(db);
  return [...user.ingredients];
}

export async function analyzeRecipe({
  input,
  type,
  pantry,
  selectedStores,
}: {
  input: string;
  type: 'url' | 'text';
  pantry: string[];
  selectedStores: string[];
}): Promise<RecipeAnalysis> {
  await delay(600);
  const db = ensureDB();
  const user = db.users.find((u) => u.id === db.sessionUserId);
  const template = pickTemplate(input || '오늘의 레시피');
  const sourceKind = detectSourceKind(input, type);
  const pantrySet = new Set(pantry.map(normalize));

  const originalIngredients: OriginalIngredient[] = template.ingredients.map((ing) => ({
    name: ing.name,
    amount: ing.amount,
    available: pantrySet.has(normalize(ing.name)),
  }));

  const adaptedIngredients: AdaptedIngredient[] = template.ingredients.map((ing) => {
    const available = pantrySet.has(normalize(ing.name));
    if (available) {
      return {
        name: ing.name,
        amount: ing.amount,
        substitute: null,
        similarity: 100,
        available: true,
      };
    }

    const alt = ing.alternatives?.find((altIng) =>
      pantrySet.has(normalize(altIng.name))
    ) || ing.alternatives?.[0];

    if (alt) {
      const altAvailable = pantrySet.has(normalize(alt.name));
      return {
        name: alt.name,
        amount: ing.amount,
        substitute: ing.name,
        similarity: alt.similarity,
        note: alt.note,
        available: altAvailable,
      };
    }

    return {
      name: ing.name,
      amount: ing.amount,
      substitute: null,
      similarity: 35,
      note: '구매가 필요해요',
      available: false,
    };
  });

  const adjustments: Adjustment[] = [];
  adaptedIngredients.forEach((ing, idx) => {
    const templateIngredient = template.ingredients[idx];
    if (!templateIngredient.alternatives) return;
    const matchedAlt = templateIngredient.alternatives.find(
      (alt) => normalize(alt.name) === normalize(ing.name)
    );
    if (matchedAlt?.adjustments) {
      adjustments.push(...matchedAlt.adjustments);
    }
  });

  const missingForShopping = adaptedIngredients
    .filter((ing) => !ing.available)
    .map((ing) => ({ name: ing.name, amount: ing.amount }));

  const shoppingList = buildShoppingList(missingForShopping, selectedStores);

  const availabilityScore =
    (originalIngredients.filter((ing) => ing.available).length /
      Math.max(originalIngredients.length, 1)) *
    60;
  const substitutionScore =
    adaptedIngredients.reduce((sum, ing) => sum + ing.similarity, 0) /
    Math.max(adaptedIngredients.length, 1) /
    2;
  const similarity = Math.min(
    98,
    Math.max(48, Math.round(availabilityScore + substitutionScore))
  );

  const createdAt = new Date().toISOString();
  const analysis: RecipeAnalysis = {
    id: createId(),
    sourceTitle: template.originalTitle,
    input,
    inputType: type,
    sourceKind,
    similarity,
    original: {
      title: template.originalTitle,
      servings: template.servings,
      totalTime: template.totalTime,
      difficulty: template.difficulty,
      ingredients: originalIngredients,
      steps: template.steps,
    },
    adapted: {
      title: template.adaptedTitle,
      servings: template.servings,
      totalTime: template.totalTime,
      difficulty: template.difficulty === '중급' ? '초급' : template.difficulty,
      ingredients: adaptedIngredients,
      steps: template.steps.map((step, idx) => {
        if (sourceKind === 'video' && idx === 0) {
          return `${step} (영상 타임스탬프 자동 인식)`;
        }
        return step;
      }),
      adjustments,
      summary:
        missingForShopping.length === 0
          ? '집에 있는 재료만으로 완성할 수 있어요!'
          : `${missingForShopping.length}가지만 구매하면 바로 만들 수 있어요`,
    },
    shoppingList,
    community: template.community,
    createdAt,
  };

  if (user) {
    user.recipesCreated += 1;
  }
  db.analyses.unshift(analysis);
  saveDB(db);

  return analysis;
}

export async function getRecentAnalyses(limit = 5): Promise<AnalysisSummary[]> {
  await delay(100);
  const db = ensureDB();
  return db.analyses.slice(0, limit).map((analysis) => ({
    id: analysis.id,
    title: analysis.adapted.title,
    createdAt: analysis.createdAt,
  }));
}

export function resetDB() {
  saveDB(cloneValue(defaultDB));
}
