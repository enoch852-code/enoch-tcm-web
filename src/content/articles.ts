import type { ConditionSlug } from './conditions';

export type ArticleCategory = ConditionSlug | 'method';

export interface ArticleCategoryMeta {
  id: ArticleCategory;
  label: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: ArticleCategory;
  categoryLabel: string;
  summary: string;
  author: string;
  authorCredential: string;
  publishedAt: string;
  updatedAt: string;
  relatedConditions: ConditionSlug[];
  coverCaption: string;
  sections: {
    scenario: string;
    judgment: string;
    misconception: string;
    redFlag: string;
    whenToSeekCare: string;
  };
}

export const articleCategories: ArticleCategoryMeta[] = [
  { id: 'pain', label: '痛症與運動損傷' },
  { id: 'gynaecology', label: '婦科' },
  { id: 'fertility', label: '備孕・不孕' },
  { id: 'insomnia', label: '失眠' },
  { id: 'method', label: '診症方法' },
];

// 首頁「最新文章」四欄等寬展示（判斷框架標題，不用療效個案標題）
export const articles: ArticleItem[] = [
  {
    slug: 'lumbar-pain-leg-numbness',
    title: '腰痛伴隨腳麻與否，評估方向為何截然不同？',
    category: 'pain',
    categoryLabel: '痛症與運動損傷',
    summary:
      '單純腰部筋膜負荷與伴隨下肢放射麻痛，在檢查重點、手法界線及轉介考量上完全不同。',
    author: '黃歷恒中醫師',
    authorCredential: '香港註冊中醫師',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-12',
    relatedConditions: ['pain'],
    coverCaption: '腰部活動評估',
    sections: {
      scenario:
        '久坐或搬運後出現腰痛，有時局限於腰骶部，有時會沿臀部延伸至大腿或小腿麻痺。',
      judgment:
        '檢查重點在於區分局部肌肉筋膜張力、關節活動受限，抑或涉及神經根刺激徵象。',
      misconception:
        '並非所有腰痛都適合直接大力拉筋或關節復位；未分清神經症狀前強行手法可能增加刺激。',
      redFlag:
        '若出現進行性下肢無力、大小便控制異常或會陰部麻木，須即時往西醫或急症室檢查。',
      whenToSeekCare:
        '痛楚持續數天未見回落、影響睡眠步行或反覆發作，建議安排面診詳細評估。',
    },
  },
  {
    slug: 'return-to-training-after-sprain',
    title: '運動扭傷消腫後，何時適合重返訓練？',
    category: 'pain',
    categoryLabel: '痛症與運動損傷',
    summary:
      '消腫止痛不等於準備好全速復操，活動幅度、單側穩定度與負荷測試缺一不可。',
    author: '黃歷恒中醫師',
    authorCredential: '香港註冊中醫師',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-10',
    relatedConditions: ['pain'],
    coverCaption: '運動復原評估',
    sections: {
      scenario:
        '扭傷腳踝或拉傷肌肉後步行不再痛楚，但一恢復跑跳或重訓便在數週內再次受傷。',
      judgment:
        '除了壓痛與腫脹外，須比對左右關節活動幅度、單腳承重穩定度及筋膜代償情況。',
      misconception:
        '僅靠短期止痛消炎即全面恢復原訓練量，容易忽略結構對稱性與組織耐受重建。',
      redFlag:
        '傷後完全無法踩地、關節明顯變形或懷疑韌帶斷裂與骨折時，應先作影像檢查。',
      whenToSeekCare:
        '腫痛逾一週仍明顯，或每次嘗試輕度訓練即復發疼痛，適合尋求系統評估與負荷規劃。',
    },
  },
  {
    slug: 'period-pain-five-records',
    title: '月經失調求診前，先整理這五項記錄',
    category: 'gynaecology',
    categoryLabel: '婦科',
    summary:
      '整理週期天數、經量變化、痛楚時段、經前反應與作息記錄，有助更準確判斷身體節奏。',
    author: '黃歷恒中醫師',
    authorCredential: '香港註冊中醫師',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-06',
    relatedConditions: ['gynaecology'],
    coverCaption: '周期節奏整理',
    sections: {
      scenario:
        '不少求診者只記得「上次經期好似遲咗」或「有時會痛」，卻難以描述近兩三個月變化。',
      judgment:
        '婦科調理著重整體周期節奏，記錄至少兩至三個周期資料能清楚反映氣血與內分泌節律。',
      misconception:
        '僅在經痛發作當日處理，忽略經期前後的體力、睡眠與情緒變化線索。',
      redFlag:
        '異常大量出血、劇烈腹痛、懷孕相關出血或停經後出血，須即時接受西醫評估。',
      whenToSeekCare:
        '周期連續數月紊亂或經痛影響日常工作學習時，可帶同記錄作面診評估。',
    },
  },
  {
    slug: 'three-types-of-insomnia',
    title: '難入睡、淺眠與早醒：三種失眠怎樣區分？',
    category: 'insomnia',
    categoryLabel: '失眠',
    summary:
      '不同睡眠型態反映不同失衡方向，記錄入睡時間與日間精神狀態有助訂立調理重點。',
    author: '黃歷恒中醫師',
    authorCredential: '香港註冊中醫師',
    publishedAt: '2026-11-08',
    updatedAt: '2026-12-02',
    relatedConditions: ['insomnia', 'pain'],
    coverCaption: '睡眠型態分析',
    sections: {
      scenario:
        '有人上床良久難以入睡，有人半夜頻頻醒來，亦有人凌晨早醒後無法再眠。',
      judgment:
        '面診同時考慮入睡速度、夜醒次數、日間精神專注力，以及有否肩頸痛楚干擾睡眠。',
      misconception:
        '未區分睡眠型態便長期飲用單一安神湯水，或只計算睡眠總時數而忽略日間疲倦感。',
      redFlag:
        '如伴隨嚴重情緒低落、自傷念頭、睡眠窒息懷疑或日間嚴重嗜睡影響駕駛，須轉介專科跟進。',
      whenToSeekCare:
        '連續數週影響日間生活及精神狀態時，建議記錄一至兩週作息並預約評估。',
    },
  },
];

export function getLatestArticles(count = 4): ArticleItem[] {
  return [...articles]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, count);
}

export function getArticlesByCondition(condition: ConditionSlug): ArticleItem[] {
  return articles.filter((item) => item.relatedConditions.includes(condition));
}
