import { useState } from 'react';
import { Plus, Edit2, Trash2, Calendar, Target, CheckCircle2, ChevronDown, ChevronRight, Sparkles, BookOpen } from 'lucide-react';
import Layout from '@/components/Layout';
import { usePlansStore } from '@/stores/plansStore';
import { generatePlanAdvice } from '@/utils/aiAdvice';

const subjects = ['语文', '数学', '英语', '阅读', '科学'];
const stages = ['小学四年级', '小学五年级', '小学六年级'];

export default function Plans() {
  const { studyPlans, dailyPlan, subjectPlans, addStudyPlan, deleteStudyPlan, toggleDailyPlanItem } = usePlansStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'subject'>('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAIPlanModal, setShowAIPlanModal] = useState(false);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [newPlan, setNewPlan] = useState({
    subject: '语文',
    milestone: '',
    content: '',
    method: '',
  });
  const [aiInput, setAiInput] = useState({ subject: '语文', stage: '小学五年级' });

  const handleAddPlan = () => {
    if (newPlan.milestone.trim() && newPlan.content.trim()) {
      addStudyPlan(newPlan);
      setNewPlan({ subject: '语文', milestone: '', content: '', method: '' });
      setShowAddModal(false);
    }
  };

  const handleGenerateAIPlan = () => {
    const suggestion = generatePlanAdvice(aiInput.subject, aiInput.stage);
    setNewPlan({
      subject: aiInput.subject,
      milestone: suggestion.milestone,
      content: '',
      method: suggestion.method,
    });
    setShowAIPlanModal(false);
    setShowAddModal(true);
  };

  return (
    <Layout>
      {/* 标题和添加按钮 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'ZCOOL KuaiLe, cursive' }}>
            学习计划
          </h1>
          <p className="text-gray-500 mt-1">制定学习目标，跟踪执行进度</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAIPlanModal(true)}
            className="bg-gradient-to-r from-purple-400 to-pink-500 text-white px-5 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            AI生成
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-5 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加计划
          </button>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'overview'
              ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-orange-50'
          }`}
        >
          总体计划
        </button>
        <button
          onClick={() => setActiveTab('subject')}
          className={`px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'subject'
              ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-orange-50'
          }`}
        >
          分科计划
        </button>
      </div>

      {activeTab === 'overview' ? (
        <>
          {/* 总体计划列表 */}
          <div className="space-y-4">
            {studyPlans.map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                      plan.subject === '语文' ? 'bg-gradient-to-r from-red-400 to-pink-500' :
                      plan.subject === '数学' ? 'bg-gradient-to-r from-blue-400 to-cyan-500' :
                      plan.subject === '英语' ? 'bg-gradient-to-r from-green-400 to-teal-500' :
                      'bg-gradient-to-r from-purple-400 to-pink-500'
                    }`}>
                      {plan.subject[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{plan.subject}</h3>
                      <p className="text-sm text-gray-500">创建于 {plan.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteStudyPlan(plan.id)}
                      className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-orange-500 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">里程碑目标</p>
                      <p className="text-gray-700">{plan.milestone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-cyan-500 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">计划内容</p>
                      <p className="text-gray-700">{plan.content}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-purple-500 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">学习方法</p>
                      <p className="text-gray-700">{plan.method}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 今日计划打卡 */}
          <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              今日计划打卡
            </h3>
            <div className="space-y-3">
              {dailyPlan.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleDailyPlanItem(item.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                    item.completed
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-gray-50 hover:bg-orange-50'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      item.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    {item.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                      {item.taskName}
                    </p>
                    <p className="text-sm text-gray-500">{item.taskContent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* 分科计划 */
        <div className="space-y-4">
          {subjectPlans.map((sp) => (
            <div key={sp.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div
                onClick={() => setExpandedSubject(expandedSubject === sp.id ? null : sp.id)}
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${
                    sp.subject === '语文' ? 'bg-gradient-to-r from-red-400 to-pink-500' :
                    sp.subject === '数学' ? 'bg-gradient-to-r from-blue-400 to-cyan-500' :
                    'bg-gradient-to-r from-green-400 to-teal-500'
                  }`}>
                    {sp.subject[0]}
                  </div>
                  <span className="text-lg font-bold text-gray-800">{sp.subject}</span>
                </div>
                {expandedSubject === sp.id ? (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                )}
              </div>
              {expandedSubject === sp.id && (
                <div className="px-4 pb-4 space-y-2">
                  {sp.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white text-sm">
                        ✓
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-700">{item.taskName}</p>
                        <p className="text-sm text-gray-500">{item.taskContent}</p>
                      </div>
                      {item.resourceLink && (
                        <a
                          href={item.resourceLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline"
                        >
                          资源链接
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 添加计划弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-orange-500" />
              添加学习计划
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">科目</label>
                <select
                  value={newPlan.subject}
                  onChange={(e) => setNewPlan({ ...newPlan, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                >
                  {subjects.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">里程碑目标</label>
                <input
                  type="text"
                  value={newPlan.milestone}
                  onChange={(e) => setNewPlan({ ...newPlan, milestone: e.target.value })}
                  placeholder="例如：期末考试90分以上"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">计划内容</label>
                <textarea
                  value={newPlan.content}
                  onChange={(e) => setNewPlan({ ...newPlan, content: e.target.value })}
                  placeholder="例如：每天背诵一首古诗，每周写一篇日记"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">学习方法</label>
                <textarea
                  value={newPlan.method}
                  onChange={(e) => setNewPlan({ ...newPlan, method: e.target.value })}
                  placeholder="例如：采用分段记忆法，先理解再背诵"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all resize-none"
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
                onClick={handleAddPlan}
                className="flex-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI生成计划弹窗 */}
      {showAIPlanModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAIPlanModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              AI生成学习计划
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">科目</label>
                <select
                  value={aiInput.subject}
                  onChange={(e) => setAiInput({ ...aiInput, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                >
                  {subjects.slice(0, 3).map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">当前学习阶段</label>
                <select
                  value={aiInput.stage}
                  onChange={(e) => setAiInput({ ...aiInput, stage: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                >
                  {stages.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAIPlanModal(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleGenerateAIPlan}
                className="flex-1 bg-gradient-to-r from-purple-400 to-pink-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                生成计划
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}