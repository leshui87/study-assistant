import type { PointRecord, Book, StudyPlan, DailyPlanItem, Mistake, AIAdvice, BookRecommendation, SubjectPlan } from '@/types';

export const mockPoints: PointRecord[] = [
  { id: '1', category: '阅读', content: '阅读《三国演义》第5回', points: 10, totalPoints: 10, date: '2026-07-13', createdAt: '2026-07-13 08:00:00' },
  { id: '2', category: '数学', content: '完成数学练习册第30页', points: 15, totalPoints: 25, date: '2026-07-13', createdAt: '2026-07-13 09:00:00' },
  { id: '3', category: '语文', content: '背诵古诗《望庐山瀑布》', points: 5, totalPoints: 30, date: '2026-07-13', createdAt: '2026-07-13 10:00:00' },
  { id: '4', category: '英语', content: '背诵英语单词20个', points: 8, totalPoints: 38, date: '2026-07-12', createdAt: '2026-07-12 14:00:00' },
  { id: '5', category: '阅读', content: '阅读《安徒生童话》', points: 10, totalPoints: 48, date: '2026-07-12', createdAt: '2026-07-12 15:00:00' },
  { id: '6', category: '数学', content: '完成口算练习50题', points: 5, totalPoints: 53, date: '2026-07-11', createdAt: '2026-07-11 16:00:00' },
  { id: '7', category: '语文', content: '写日记一篇', points: 12, totalPoints: 65, date: '2026-07-11', createdAt: '2026-07-11 17:00:00' },
  { id: '8', category: '英语', content: '完成英语听力练习', points: 10, totalPoints: 75, date: '2026-07-10', createdAt: '2026-07-10 18:00:00' },
  { id: '9', category: '阅读', content: '阅读《科学画报》', points: 8, totalPoints: 83, date: '2026-07-10', createdAt: '2026-07-10 19:00:00' },
  { id: '10', category: '数学', content: '整理错题本', points: 15, totalPoints: 98, date: '2026-07-09', createdAt: '2026-07-09 20:00:00' },
];

export const mockBooks: Book[] = [
  { id: '1', category: '文学名著', title: '三国演义', purchaseChannel: '京东', purchaseDate: '2026-01-15', cover: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=Chinese%20classic%20novel%20Romance%20of%20Three%20Kingdoms%20book%20cover%20with%20ancient%20warriors%20and%20castles&image_size=square' },
  { id: '2', category: '童话故事', title: '安徒生童话', purchaseChannel: '当当', purchaseDate: '2026-02-20', cover: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=Andersen%20fairy%20tales%20book%20cover%20with%20beautiful%20princess%20and%20magic%20forest&image_size=square' },
  { id: '3', category: '科普读物', title: '科学画报', purchaseChannel: '书店', purchaseDate: '2026-03-10', cover: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=Science%20magazine%20cover%20with%20space%20and%20astronomy%20images&image_size=square' },
  { id: '4', category: '历史传记', title: '中华上下五千年', purchaseChannel: '拼多多', purchaseDate: '2026-04-05', cover: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=Chinese%20history%20book%20cover%20with%20ancient%20civilization%20and%20emperors&image_size=square' },
  { id: '5', category: '作文辅导', title: '小学生优秀作文选', purchaseChannel: '淘宝', purchaseDate: '2026-05-12', cover: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=Chinese%20composition%20book%20cover%20for%20primary%20school%20students&image_size=square' },
];

export const mockStudyPlans: StudyPlan[] = [
  { id: '1', subject: '语文', milestone: '五年级上册单元测试80分以上', content: '每天背诵一首古诗，每周写一篇日记', method: '采用分段记忆法，先理解诗意再背诵', createdAt: '2026-07-01' },
  { id: '2', subject: '数学', milestone: '掌握四则运算', content: '每天练习口算50题，每周完成一套试卷', method: '使用错题本记录错误，定期复习', createdAt: '2026-07-01' },
  { id: '3', subject: '英语', milestone: '英语期末考试90分以上', content: '每天背诵20个单词，每周进行一次听力练习', method: '利用碎片时间记忆单词，多听英语儿歌', createdAt: '2026-07-01' },
  { id: '4', subject: '阅读', milestone: '每月阅读2本课外书', content: '每天阅读30分钟', method: '制定阅读计划，做阅读笔记', createdAt: '2026-07-01' },
];

export const mockDailyPlan: DailyPlanItem[] = [
  { id: '1', planId: '1', taskName: '背诵古诗', taskContent: '背诵《望庐山瀑布》', resourceLink: 'https://www.xueersi.com', completed: true, date: '2026-07-13' },
  { id: '2', planId: '2', taskName: '数学练习', taskContent: '完成练习册第30页', resourceLink: 'https://www.pep.com.cn', completed: true, date: '2026-07-13' },
  { id: '3', planId: '3', taskName: '英语单词', taskContent: '背诵20个英语单词', resourceLink: 'https://www.ebigear.com', completed: false, date: '2026-07-13' },
  { id: '4', planId: '4', taskName: '阅读', taskContent: '阅读《三国演义》第5回', completed: false, date: '2026-07-13' },
];

export const mockMistakes: Mistake[] = [
  { id: '1', subject: '数学', knowledgePoint: '四则运算', question: '计算：25×4+36÷6', answer: '错误答案：106', analysis: '运算顺序错误，应该先乘除后加减', date: '2026-07-13' },
  { id: '2', subject: '语文', knowledgePoint: '多音字', question: '\"行\"在\"银行\"中读什么', answer: '错误答案：xíng', analysis: '应读háng，表示机构名称', date: '2026-07-12' },
  { id: '3', subject: '数学', knowledgePoint: '分数加减法', question: '计算：1/2 + 1/3', answer: '错误答案：2/5', analysis: '没有通分，正确答案是5/6', date: '2026-07-11' },
  { id: '4', subject: '英语', knowledgePoint: '动词时态', question: 'She ____ to school every day.', answer: '错误答案：go', analysis: '主语是第三人称单数，应填goes', date: '2026-07-10' },
  { id: '5', subject: '数学', knowledgePoint: '四则运算', question: '计算：(12+8)×3', answer: '错误答案：44', analysis: '括号内计算正确，但乘法计算错误，正确答案是60', date: '2026-07-09' },
];

export const mockAIAdvice: AIAdvice[] = [
  { id: '1', type: 'points', content: '本周阅读类积分比上周增长40%，建议周末带孩子去书店选一本喜欢的书作为奖励', action: '去书店', priority: 'high', createdAt: '2026-07-13' },
  { id: '2', type: 'books', content: '根据已有书籍和孩子的年级，推荐阅读《小王子》，适合培养孩子的想象力和情感认知', action: '查看详情', priority: 'medium', createdAt: '2026-07-13' },
  { id: '3', type: 'plans', content: '数学计划执行良好，建议增加几何知识的学习内容', action: '添加计划', priority: 'medium', createdAt: '2026-07-12' },
  { id: '4', type: 'mistakes', content: '发现孩子在四则运算方面存在薄弱，建议加强运算顺序的练习', action: '查看错题', priority: 'high', createdAt: '2026-07-12' },
];

export const mockBookRecommendations: BookRecommendation[] = [
  { id: '1', title: '小王子', author: '圣埃克苏佩里', reason: '适合培养孩子的想象力和情感认知，语言优美', category: '童话故事', recommendedAge: '8-12岁' },
  { id: '2', title: '夏洛的网', author: 'E·B·怀特', reason: '关于友谊和生命的经典故事，深受孩子们喜爱', category: '儿童文学', recommendedAge: '7-11岁' },
  { id: '3', title: '神奇校车', author: '乔安娜·柯尔', reason: '科普读物的经典之作，用有趣的故事传递科学知识', category: '科普读物', recommendedAge: '6-10岁' },
  { id: '4', title: '水浒传', author: '施耐庵', reason: '中国四大名著之一，培养孩子的文学素养', category: '文学名著', recommendedAge: '10-14岁' },
];

export const mockSubjectPlans: SubjectPlan[] = [
  {
    id: '1',
    subject: '语文',
    items: [
      { id: '1-1', taskName: '背诵古诗', taskContent: '每天背诵一首古诗', resourceLink: 'https://www.xueersi.com' },
      { id: '1-2', taskName: '写日记', taskContent: '每周写两篇日记', resourceLink: '' },
      { id: '1-3', taskName: '阅读理解', taskContent: '每天做一篇阅读理解', resourceLink: 'https://www.pep.com.cn' },
    ],
  },
  {
    id: '2',
    subject: '数学',
    items: [
      { id: '2-1', taskName: '口算练习', taskContent: '每天练习50道口算题', resourceLink: '' },
      { id: '2-2', taskName: '应用题', taskContent: '每天做3道应用题', resourceLink: '' },
      { id: '2-3', taskName: '错题整理', taskContent: '每周整理一次错题本', resourceLink: '' },
    ],
  },
  {
    id: '3',
    subject: '英语',
    items: [
      { id: '3-1', taskName: '单词背诵', taskContent: '每天背诵20个单词', resourceLink: 'https://www.ebigear.com' },
      { id: '3-2', taskName: '听力练习', taskContent: '每周进行一次听力练习', resourceLink: '' },
      { id: '3-3', taskName: '口语对话', taskContent: '每天练习口语10分钟', resourceLink: '' },
    ],
  },
];
