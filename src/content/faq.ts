import type { ConditionSlug } from './conditions';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqByCondition: Record<ConditionSlug, FAQItem[]> = {
  pain: [
    {
      id: 'pain-gentle-adjustment',
      question: '正骨會否很大力或很痛？',
      answer:
        '不會以大力取勝。柔式正骨重視溫和、準確及身體即時反應，治療前會先說明步驟；過程中有任何不適可隨時提出，如評估後認為不適合手法（例如急性紅腫期或存在警號徵象），不會勉強進行。',
    },
    {
      id: 'pain-how-many-sessions',
      question: '需要治療多少次才會見效？',
      answer:
        '次數視乎成因層次、受傷時間長短及日常負荷能否配合調整而定。首次評估後會訂立階段目標與覆診檢討時間，觀察痛楚、活動幅度及功能耐受變化，不會無限期跟進。',
    },
    {
      id: 'pain-need-herbs',
      question: '處理痛症是否一定要服用中藥？',
      answer:
        '未必需要。若問題集中於筋骨結構、筋膜張力與動作負荷，多以柔式正骨、理筋配合針灸為主；如兼見氣血偏虛、恢復較慢或痛楚影響睡眠等內因，方會建議配合中藥調理。',
    },
  ],
  gynaecology: [],
  fertility: [],
  insomnia: [],
};
