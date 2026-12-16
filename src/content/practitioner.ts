export interface MediaAssetSpec {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectRatio: '4/5' | '3/2' | '16/10';
  status: 'placeholder' | 'ready';
}

export interface CityMethodStep {
  stepNumber: string;
  cityStage: string;
  tcmAction: string;
  summary: string;
}

export interface PractitionerProfile {
  nameZh: string;
  nameEn: string;
  academicBadge: string;
  heroHeading: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  philosophyLead: string;
  aboutShortBio: string;
  heroPortrait: MediaAssetSpec;
  cityMethod: {
    eyebrow: string;
    heading: string;
    steps: CityMethodStep[];
    sequenceNote: string;
  };
  credentials: string[];
}

// TODO(黃醫師確認): 核實註冊編號、華夏書院講師現況、臧舒秀醫師師承稱謂、運動員項目水平、講座機構名稱，並提供真實半身相片
export const practitioner: PractitionerProfile = {
  nameZh: '黃歷恒中醫師',
  nameEn: 'Enoch Wong',
  academicBadge: '香港註冊中醫師｜香港大學中醫學碩士（婦科）',
  heroHeading: '先正骨，後通絡，再養氣血。',
  heroSubtitle:
    '專注痛症與運動損傷、婦科、備孕不孕與失眠，以柔式正骨、理筋調氣配合針灸中藥，先判斷根源，再決定治療。',
  heroPrimaryCta: '預約診症',
  heroSecondaryCta: '了解診症方法',
  philosophyLead:
    '身體各層互相關聯。診療由筋骨結構與動作負荷、經絡氣血到臟腑內因逐層判斷，不以單一方藥或手法套用所有人。',
  aboutShortBio:
    '香港大學中醫學全科學士及婦科碩士，臨床結合南少林柔式正骨、針灸與中藥辨證。在學期間師從第七代傳人修習程派南城八卦掌，加上逾十年運動員經驗，從動作受力與整體氣血同步評估問題根源。',
  heroPortrait: {
    id: 'enoch-hero-portrait',
    src: '/images/enoch-hero-portrait.webp',
    alt: '黃歷恒中醫師專業半身像',
    caption: '黃歷恒中醫師半身像',
    aspectRatio: '4/5',
    status: 'placeholder',
  },
  cityMethod: {
    eyebrow: '身體如城市',
    heading: '先建立結構，再疏通道路與調養氣血',
    steps: [
      {
        stepNumber: '01',
        cityStage: '起基建',
        tcmAction: '柔式正骨・理筋',
        summary: '溫和調整骨錯位與筋膜張力，讓身體回到穩固結構。',
      },
      {
        stepNumber: '02',
        cityStage: '通道路',
        tcmAction: '針灸通經絡',
        summary: '疏通氣血運行的經絡通道，協助局部與整體修復。',
      },
      {
        stepNumber: '03',
        cityStage: '增人口',
        tcmAction: '中藥調補氣血',
        summary: '調理臟腑虛實與氣血底氣，重建月經周期與睡眠節奏。',
      },
      {
        stepNumber: '04',
        cityStage: '城市繁榮',
        tcmAction: '功能恢復',
        summary: '痛楚減輕、活動自如，逐步恢復日常與運動負荷能力。',
      },
    ],
    sequenceNote:
      '正骨、針灸與中藥屬於同一套建設次序；實際先後與配合方式，按面診判斷決定。',
  },
  credentials: [
    '香港註冊中醫師',
    '香港大學中醫學全科學士及碩士（婦科）',
    '香港大學婦科常見腫瘤中醫藥防治培訓證書',
    '隨南少林傳承人臧舒秀醫師學習柔式正骨',
    '上海中醫藥大學附屬曙光醫院臨床實習',
    '師從第七代傳人潘學植先生習程派八卦掌',
    '逾十年運動員訓練及比賽背景',
    '社區健康講座講者（失眠主題）',
  ],
};
