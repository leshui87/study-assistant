import { useState } from 'react';
import { Plus, Edit2, Trash2, AlertCircle, Search, TrendingUp } from 'lucide-react';
import Layout from '@/components/Layout';
import AIAdviceCard from '@/components/Card/AIAdviceCard';
import { useMistakesStore } from '@/stores/mistakesStore';
import { analyzeMistakes } from '@/utils/aiAdvice';

const subjects = ['语文', '数学', '英语', '科学'];
const knowledgePoints: Record<string, string[]> = {
  语文: ['多音字', '词语理解', '阅读理解', '作文'],
  数学: ['四则运算', '分数加减法', '几何图形', '应用题'],
  英语: ['单词拼写', '动词时态', '语法', '阅读理解'],
  科学: ['物理常识', '化学实验', '生物知识', '地理常识'],
};

export default function Mistakes() {
  const { mistakes, addMistake, deleteMistake } = useMistakesStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [newMistake, setNewMistake] = useState({
    subject: '数学',
    knowledgePoint: '四则运算',
    question: '',
    answer: '',
    analysis: '',
    date: new Date().toISOString().split('T')[0],
  });

  const { weakPoints, advice } = analyzeMistakes(mistakes);

  const filteredMistakes = mistakes.filter(m => {
    const matchSearch = m.question.includes(searchTerm) || m.knowledgePoint.includes(searchTerm);
    const matchSubject = !selectedSubject || m.subject === selectedSubject;
    return matchSearch && matchSubject;
  });

  const handleAddMistake = () => {
    if (newMistake.question.trim()) {
      addMistake(newMistake);
      setNewMistake({
        subject: '数学',
        knowledgePoint: '四则运算',
        question: '',
        answer: '',
        analysis: '',
        date: new Date().toISOString().split('T')[0],
      });
      setShowAddModal(false);
    }
  };

  return (
    <Layout>
      {/* 标题和添加按钮 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'ZCOOL KuaiLe, cursive' }}>
            错题管理
          </h1>
          <p className="text-gray-500 mt-1">记录错题，AI智能分析薄弱点</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-red-400 to-orange-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          添加错题
        </button>
      </div>

      {/* AI分析建议 */}
      {advice && (
        <div className="mb-6">
          <AIAdviceCard type="mistakes" content={advice} />
        </div>
      )}

      {/* 薄弱知识点统计 */}
      {weakPoints.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-red-500" />
            薄弱知识点分析
          </h3>
          <div className="flex flex-wrap gap-2">
            {weakPoints.map((point, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 rounded-full text-sm font-medium"
              >
                {point}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索错题..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
            />
          </div>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
          >
            <option value="">全部科目</option>
            {subjects.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 错题列表 */}
      <div className="space-y-4">
        {filteredMistakes.map((mistake) => (
          <div
            key={mistake.id}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  mistake.subject === '语文' ? 'bg-gradient-to-r from-red-400 to-pink-500' :
                  mistake.subject === '数学' ? 'bg-gradient-to-r from-blue-400 to-cyan-500' :
                  mistake.subject === '英语' ? 'bg-gradient-to-r from-green-400 to-teal-500' :
                  'bg-gradient-to-r from-purple-400 to-pink-500'
                }`}>
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{mistake.subject}</h3>
                  <p className="text-sm text-gray-500">{mistake.knowledgePoint}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{mistake.date}</span>
                <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteMistake(mistake.id)}
                  className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500 mb-1">题目</p>
                <p className="text-gray-800">{mistake.question}</p>
              </div>
              <div className="bg-red-50 rounded-xl p-4">
                <p className="text-sm text-red-500 mb-1">错误答案</p>
                <p className="text-red-700">{mistake.answer}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4">
                <p className="text-sm text-green-500 mb-1">正确解析</p>
                <p className="text-green-700">{mistake.analysis}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMistakes.length === 0 && (
        <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-400">暂无错题记录</p>
        </div>
      )}

      {/* 添加错题弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-red-500" />
              添加错题
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">科目</label>
                <select
                  value={newMistake.subject}
                  onChange={(e) => setNewMistake({ 
                    ...newMistake, 
                    subject: e.target.value,
                    knowledgePoint: knowledgePoints[e.target.value]?.[0] || ''
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                >
                  {subjects.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">知识点</label>
                <select
                  value={newMistake.knowledgePoint}
                  onChange={(e) => setNewMistake({ ...newMistake, knowledgePoint: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                >
                  {(knowledgePoints[newMistake.subject] || []).map(point => (
                    <option key={point} value={point}>{point}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">题目</label>
                <textarea
                  value={newMistake.question}
                  onChange={(e) => setNewMistake({ ...newMistake, question: e.target.value })}
                  placeholder="请输入错题内容"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">错误答案</label>
                <input
                  type="text"
                  value={newMistake.answer}
                  onChange={(e) => setNewMistake({ ...newMistake, answer: e.target.value })}
                  placeholder="请输入孩子的错误答案"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">正确解析</label>
                <textarea
                  value={newMistake.analysis}
                  onChange={(e) => setNewMistake({ ...newMistake, analysis: e.target.value })}
                  placeholder="请输入正确答案和解析"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">日期</label>
                <input
                  type="date"
                  value={newMistake.date}
                  onChange={(e) => setNewMistake({ ...newMistake, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleAddMistake}
                className="flex-1 bg-gradient-to-r from-red-400 to-orange-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}