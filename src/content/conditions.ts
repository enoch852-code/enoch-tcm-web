import type { MediaAssetSpec } from './practitioner';

export type ConditionSlug = 'pain' | 'gynaecology' | 'fertility' | 'insomnia';

export interface ConditionSummary {
  slug: ConditionSlug;
  path: string;
  title: string;
  cardSummary: string;
  cardActionLabel: string;
  order: string;
}

export interface PainPresentationItem {
  title: string;
  description: string;
}

export interface PainDetailContent {
  slug: 'pain';
  path: '/pain/';
  pageTitle: string;
  pageSubtitle: string;
  assessmentImage: MediaAssetSpec;
  narrativeSections: Array<{
    subheading: string;
    body: string;
  }>;
  commonPresentations: {
    heading: string;
    items: PainPresentationItem[];
  };
  judgmentSteps: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  treatmentTools: {
    heading: string;
    tools: Array<{
      name: string;
      detail: string;
    }>;
    reviewIndicators: string[];
    balanceStatement: string;
  };
  boundaryReferral: {
    heading: string;
    lead: string;
    redFlags: string[];
  };
}

export const conditionSummaries: ConditionSummary[] = [
  {
    slug: 'pain',
    path: '/pain/',
    title: '痛症與運動損傷',
    cardSummary:
      '運動扭傷、工作勞損及反覆腰頸背膝痛，先分清結構負荷與氣血層次，重視活動功能恢復。',
    cardActionLabel: '了解詳情',
    order: '01',
  },
  {
    slug: 'gynaecology',
    path: '/gynaecology/',
    title: '婦科',
    cardSummary:
      '月經失調、痛經與經前不適，按周期記錄與階段檢討調整節奏，而非僅止單次症狀。',
    cardActionLabel: '了解詳情',
    order: '02',
  },
  {
    slug: 'fertility',
    path: '/fertility/',
    title: '備孕・不孕',
    cardSummary:
      '備孕是雙方的事。先整理周期與既往檢查資料，釐清中醫調理位置及西醫評估需要。',
    cardActionLabel: '了解詳情',
    order: '03',
  },
  {
    slug: 'insomnia',
    path: '/insomnia/',
    title: '失眠',
    cardSummary:
      '難入睡、淺眠與早醒成因各異，先分清睡眠型態及日間功能狀態，再配合中藥針灸調理。',
    cardActionLabel: '了解詳情',
    order: '04',
  },
];

// TODO(黃醫師確認): 核實常見求診情況及紅旗轉介清單增刪
export const painDetailContent: PainDetailContent = {
  slug: 'pain',
  path: '/pain/',
  pageTitle: '痛症與運動損傷',
  pageSubtitle: '柔式正骨・理筋調氣，配合針灸與中藥',
  assessmentImage: {
    id: 'pain-assessment',
    src: '/images/pain-assessment.webp',
    alt: '關節活動評估與柔式理筋示意',
    caption: '關節活動度評估示意',
    aspectRatio: '3/2',
    status: 'placeholder',
  },
  narrativeSections: [
    {
      subheading: '同一位置痛楚，成因各有不同',
      body: '痛楚是身體的警號，但同一部位不適，背後成因未必相同：可能源於運動扭傷或負荷過大，亦可能關乎筋骨張力、經絡阻滯或睡眠恢復不足。',
    },
    {
      subheading: '三層評估：結構、經絡與內因',
      body: '問診與觸診會同步檢視關節排列與動作模式、局部經絡氣血運行，以及睡眠壓力等內因，先辨清主次層次，才決定合適治療方案。',
    },
    {
      subheading: '目標不止止痛，更重視功能恢復',
      body: '除舒緩不適外，跟進指標涵蓋活動幅度、力量耐受、工作姿勢持續力，以及逐步重返運動訓練後的翌日身體反應。',
    },
  ],
  commonPresentations: {
    heading: '常見求診情況',
    items: [
      {
        title: '腰、頸、肩、背、膝反覆痛症',
        description:
          '時好時壞的局部痠痛或僵硬，多涉及關節代償、筋膜張力不均或經絡氣血運行受阻。',
      },
      {
        title: '運動扭傷、拉傷與復操反覆不適',
        description:
          '運動軟組織損傷，或恢復訓練加量後再次疼痛，需結合動作穩定度與負荷管理評估。',
      },
      {
        title: '工作勞損與久坐姿勢負荷',
        description:
          '長時間維持同一姿勢或重複動作引起的肩頸繃緊、腰背牽扯及活動受限。',
      },
      {
        title: '痛楚干擾睡眠與日常活動',
        description:
          '翻身轉側痛醒、行樓梯或提舉受影響時，須同步處理局部痛源與整體恢復節奏。',
      },
    ],
  },
  judgmentSteps: [
    {
      step: '01',
      title: '釐清時間線與負荷變化',
      detail: '了解起病經過、痛楚性質、加劇或緩解動作，以及受影響的日常或運動功能。',
    },
    {
      step: '02',
      title: '檢查關節活動與筋膜張力',
      detail: '評估局部結構排列、壓痛反應、動作模式與雙側活動幅度差異，並先排除警號徵象。',
    },
    {
      step: '03',
      title: '整合經絡氣血與生活內因',
      detail: '配合寒熱虛實、睡眠及工作消耗狀態，訂立分階段治療及覆診檢討指標。',
    },
  ],
  treatmentTools: {
    heading: '治療配合與功能檢討指標',
    tools: [
      {
        name: '柔式正骨',
        detail: '以溫和準確手法調整輕微失衡的關節結構，不追求大力或關節聲響。',
      },
      {
        name: '理筋與筋膜處理',
        detail: '鬆解繃緊受限的肌腱及筋膜張力，減輕牽扯與代償負荷。',
      },
      {
        name: '針灸',
        detail: '按經絡循行與局部反應選穴疏通氣血，調節痛楚敏感與肌肉緊張。',
      },
      {
        name: '中藥與負荷管理',
        detail: '視氣血虛實配合內服中藥，並提供暫時活動調整及漸進訓練建議。',
      },
    ],
    reviewIndicators: [
      '痛楚強度與發作頻率變化',
      '關節活動幅度改善（如轉頸、彎腰、深蹲）',
      '日常久坐、步行及工作負荷耐受度',
      '恢復運動訓練後的翌日身體反應',
      '夜間睡眠受痛楚干擾的程度',
    ],
    balanceStatement:
      '專業協作原則：不聲稱代替物理治療或西醫運動醫學評估；如判斷需要影像檢查、系統性肌力復康或跨專業跟進，會明確建議轉介。',
  },
  boundaryReferral: {
    heading: '邊界與轉介：出現以下情況請先作西醫或急症評估',
    lead: '安全優先。以下徵象可能涉及骨折、神經受壓或非肌肉骨骼內科急症，請勿單以推拿或門診調理延誤檢查：',
    redFlags: [
      '嚴重外傷、高處墮下、交通意外或明顯外力撞擊後劇痛',
      '懷疑骨折、關節明顯變形或完全無法承重活動',
      '進行性肢體麻痺、肌肉無力、足下垂或協調迅速轉差',
      '腰背痛伴隨大小便功能改變或會陰部麻木',
      '不明原因體重下降、夜間靜止劇痛不減或相關腫瘤病史',
      '發燒、發冷伴隨局部紅腫熱痛，或伴隨胸痛呼吸困難',
    ],
  },
};
