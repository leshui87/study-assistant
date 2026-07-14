// AI 建议生成器
import type { PointRecord, Mistake, Book } from '@/types';

// 积分趋势分析
export function analyzePointsTrend(points: PointRecord[]): string[] {
  const advices: string[] = [];
  
  // 按分类统计
  const categoryPoints: Record<string, { thisWeek: number; lastWeek: number }> = {};
  const now = new Date();
  const thisWeekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
  const lastWeekStart = new Date(thisWeekStart.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  points.forEach(point => {
    const date = new Date(point.date);
    if (!categoryPoints[point.category]) {
      categoryPoints[point.category] = { thisWeek: 0, lastWeek: 0 };
    }
    
    if (date >= thisWeekStart) {
      categoryPoints[point.category].thisWeek += point.points;
    } else if (date >= lastWeekStart && date < thisWeekStart) {
      categoryPoints[point.category].lastWeek += point.points;
    }
  });
  
  // 分析趋势并生成建议
  Object.entries(categoryPoints).forEach(([category, data]) => {
    if (data.lastWeek > 0 && data.thisWeek > 0) {
      const growth = ((data.thisWeek - data.lastWeek) / data.lastWeek) * 100;
      if (growth > 30) {
        advices.push(`本周${category}类积分比上周增长${Math.round(growth)}%，建议周末带孩子去书店选一本喜欢的书作为奖励 🎉`);
      } else if (growth < -20) {
        advices.push(`本周${category}类积分比上周下降${Math.abs(Math.round(growth))}%，建议和孩子一起分析原因，制定改进计划 📝`);
      }
    }
  });
  
  // 总积分达到里程碑
  const totalPoints = points.reduce((sum, p) => sum + p.points, 0);
  if (totalPoints >= 100 && totalPoints < 150) {
    advices.push(`恭喜！总积分已突破100分，建议给孩子一个小奖励，保持学习动力 🏆`);
  } else if (totalPoints >= 200) {
    advices.push(`太棒了！总积分已突破200分，建议给孩子一个大奖励，比如看一场电影或去游乐园 🎬`);
  }
  
  return advices;
}

// 错题分析
export function analyzeMistakes(mistakes: Mistake[]): { weakPoints: string[]; advice: string } {
  const knowledgePointCount: Record<string, number> = {};
  
  mistakes.forEach(mistake => {
    knowledgePointCount[mistake.knowledgePoint] = (knowledgePointCount[mistake.knowledgePoint] || 0) + 1;
  });
  
  const weakPoints = Object.entries(knowledgePointCount)
    .filter(([_, count]) => count >= 2)
    .map(([point]) => point);
  
  let advice = '';
  if (weakPoints.length > 0) {
    advice = `发现孩子在「${weakPoints.join('、')}」方面存在薄弱，建议加强针对性练习`;
  }
  
  return { weakPoints, advice };
}

// 书籍推荐
export function generateBookRecommendations(books: Book[], grade: string): string[] {
  const recommendations: string[] = [];
  
  // 根据已有书籍分析阅读偏好
  const categories = [...new Set(books.map(b => b.category))];
  
  if (categories.includes('童话故事')) {
    recommendations.push('根据孩子的阅读偏好，推荐《小王子》，培养想象力和情感认知');
  }
  if (categories.includes('文学名著')) {
    recommendations.push('孩子对文学名著有兴趣，推荐《城南旧事》，感受北京胡同文化');
  }
  if (categories.includes('科普读物')) {
    recommendations.push('推荐《神奇校车》系列，用有趣的故事传递科学知识');
  }
  
  // 根据年级推荐
  const gradeNum = parseInt(grade) || 5;
  if (gradeNum >= 4) {
    recommendations.push('建议阅读《中华上下五千年》，培养历史知识和文化素养');
  }
  if (gradeNum >= 5) {
    recommendations.push('可以尝试《西游记》，感受中国古典文学的魅力');
  }
  
  return recommendations;
}

// 学习计划建议
export function generatePlanAdvice(subject: string, currentStage: string): { milestone: string; method: string } {
  const planSuggestions: Record<string, Record<string, { milestone: string; method: string }>> = {
    语文: {
      小学四年级: {
        milestone: '期末考试85分以上，掌握重点古诗背诵',
        method: '每天背诵一首古诗，每周写两篇日记，多读优秀作文'
      },
      小学五年级: {
        milestone: '期末考试88分以上，阅读理解得分率90%以上',
        method: '增加阅读量，每天做一篇阅读理解，积累写作素材'
      },
      小学六年级: {
        milestone: '小升初语文成绩90分以上',
        method: '系统复习小学语文知识，加强古诗文和作文训练'
      }
    },
    数学: {
      小学四年级: {
        milestone: '掌握四则运算，期末考试90分以上',
        method: '每天练习口算50题，整理错题本，理解运算规律'
      },
      小学五年级: {
        milestone: '掌握分数运算和几何基础，期末考试88分以上',
        method: '加强分数运算练习，学习几何图形的面积计算'
      },
      小学六年级: {
        milestone: '小升初数学成绩95分以上',
        method: '系统复习小学数学知识，重点攻克应用题和几何'
      }
    },
    英语: {
      小学四年级: {
        milestone: '掌握300个基础单词，期末考试85分以上',
        method: '每天背诵10个单词，多听英语儿歌，培养语感'
      },
      小学五年级: {
        milestone: '掌握500个单词，能进行简单对话',
        method: '每天背诵15个单词，每周练习听力，尝试英语日记'
      },
      小学六年级: {
        milestone: '小升初英语成绩92分以上',
        method: '系统复习小学英语语法，加强阅读理解和写作'
      }
    }
  };
  
  return planSuggestions[subject]?.[currentStage] || {
    milestone: '制定合理的学期目标',
    method: '根据实际情况制定详细的学习计划'
  };
}

// 生成AI学情报告
export function generateStudyReport(points: PointRecord[], mistakes: Mistake[], books: Book[]): string {
  const totalPoints = points.reduce((sum, p) => sum + p.points, 0);
  const { weakPoints } = analyzeMistakes(mistakes);
  const categories = [...new Set(points.map(p => p.category))];
  
  const report = `
📊 **本周学情报告**

🏆 总积分：${totalPoints}分
✅ 完成任务：${points.length}项
📚 阅读书籍：${books.length}本

📈 优势领域：${categories.slice(0, 2).join('、')}
⚠️ 需加强：${weakPoints.length > 0 ? weakPoints.join('、') : '暂无明显薄弱点'}

💡 AI建议：继续保持良好的学习习惯，${weakPoints.length > 0 ? `重点关注${weakPoints[0]}的学习` : '全面均衡发展'}！
  `;
  
  return report;
}