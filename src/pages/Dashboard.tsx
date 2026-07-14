import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, BookOpen, Calendar, Trophy, Target, Flame, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/Layout';
import StatCard from '@/components/Card/StatCard';
import AIAdviceCard from '@/components/Card/AIAdviceCard';
import { usePointsStore } from '@/stores/pointsStore';
import { useBooksStore } from '@/stores/booksStore';
import { usePlansStore } from '@/stores/plansStore';
import { useMistakesStore } from '@/stores/mistakesStore';
import { analyzePointsTrend, analyzeMistakes, generateStudyReport } from '@/utils/aiAdvice';

export default function Dashboard() {
  const navigate = useNavigate();
  const { points } = usePointsStore();
  const { books } = useBooksStore();
  const { dailyPlan } = usePlansStore();
  const { mistakes } = useMistakesStore();
  const [showReport, setShowReport] = useState(false);

  // 计算统计数据
  const totalPoints = points.reduce((sum, p) => sum + p.points, 0);
  const todayCompleted = dailyPlan.filter(item => item.completed).length;
  const todayTotal = dailyPlan.length;
  const streakDays = 7; // 连续打卡天数

  // AI建议
  const pointAdvices = analyzePointsTrend(points);
  const { advice: mistakeAdvice } = analyzeMistakes(mistakes);
  const studyReport = generateStudyReport(points, mistakes, books);

  // 今日待办
  const todayTodos = dailyPlan.filter(item => item.date === new Date().toISOString().split('T')[0]);

  return (
    <Layout>
      {/* 欢迎横幅 */}
      <div className="mb-6 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="absolute right-20 bottom-0 w-32 h-32 bg-white/10 rounded-full mb-[-64px]" />
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'ZCOOL KuaiLe, cursive' }}>
            今日学习加油！ 🎯
          </h2>
          <p className="text-white/90">保持好习惯，每天进步一点点</p>
          <div className="mt-4 flex gap-4">
            <button 
              onClick={() => setShowReport(true)}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              AI学情报告
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="总积分"
          value={totalPoints}
          icon={<Star className="w-7 h-7 text-white" />}
          trend="本周+30"
          color="from-yellow-400 to-orange-500"
          onClick={() => navigate('/points')}
        />
        <StatCard
          title="今日完成"
          value={`${todayCompleted}/${todayTotal}`}
          icon={<CheckCircle2 className="w-7 h-7 text-white" />}
          trend={todayCompleted === todayTotal ? '全部完成!' : '继续加油'}
          color="from-green-400 to-cyan-500"
          onClick={() => navigate('/plans')}
        />
        <StatCard
          title="阅读书籍"
          value={books.length}
          icon={<BookOpen className="w-7 h-7 text-white" />}
          color="from-cyan-400 to-blue-500"
          onClick={() => navigate('/books')}
        />
        <StatCard
          title="连续打卡"
          value={`${streakDays}天`}
          icon={<Flame className="w-7 h-7 text-white" />}
          trend="继续保持!"
          color="from-red-400 to-pink-500"
        />
      </div>

      {/* 今日待办 */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-500" />
            今日待办
          </h3>
          <button 
            onClick={() => navigate('/plans')}
            className="text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            查看全部
          </button>
        </div>
        <div className="space-y-3">
          {todayTodos.length > 0 ? todayTodos.slice(0, 3).map(item => (
            <div 
              key={item.id}
              className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                item.completed 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-gray-50 hover:bg-orange-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                item.completed 
                  ? 'bg-green-500' 
                  : 'bg-gray-300'
              }`}>
                {item.completed && <CheckCircle2 className="w-5 h-5 text-white" />}
              </div>
              <div className="flex-1">
                <p className={`font-medium ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                  {item.taskName}
                </p>
                <p className="text-sm text-gray-500">{item.taskContent}</p>
              </div>
            </div>
          )) : (
            <div className="text-center py-8 text-gray-400">
              <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>暂无今日待办</p>
            </div>
          )}
        </div>
      </div>

      {/* AI智能建议 */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-500" />
          AI智能建议
        </h3>
        <div className="space-y-4">
          {pointAdvices.length > 0 && pointAdvices.slice(0, 2).map((advice, index) => (
            <AIAdviceCard
              key={index}
              type="points"
              content={advice}
            />
          ))}
          {mistakeAdvice && (
            <AIAdviceCard
              type="mistakes"
              content={mistakeAdvice}
              action="查看错题"
              onAction={() => navigate('/mistakes')}
            />
          )}
        </div>
      </div>

      {/* AI学情报告弹窗 */}
      {showReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowReport(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-orange-500" />
                AI学情报告
              </h3>
              <button 
                onClick={() => setShowReport(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap text-gray-700 text-sm bg-gray-50 p-4 rounded-xl">
                {studyReport}
              </pre>
            </div>
            <div className="mt-6 flex gap-3">
              <button 
                onClick={() => navigate('/points')}
                className="flex-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                查看积分详情
              </button>
              <button 
                onClick={() => navigate('/mistakes')}
                className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                查看错题分析
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}