import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import AIAdviceCard from '@/components/Card/AIAdviceCard';
import { usePointsStore } from '@/stores/pointsStore';
import { analyzePointsTrend } from '@/utils/aiAdvice';

const categories = ['阅读', '数学', '语文', '英语', '科学', '其他'];

export default function Points() {
  const { points, addPoint, deletePoint } = usePointsStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newPoint, setNewPoint] = useState({ category: '阅读', content: '', points: 5 });

  const advices = analyzePointsTrend(points);

  const filteredPoints = points.filter(p => {
    const matchSearch = p.content.includes(searchTerm) || p.category.includes(searchTerm);
    const matchCategory = !selectedCategory || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleAddPoint = () => {
    if (newPoint.content.trim()) {
      addPoint({
        category: newPoint.category,
        content: newPoint.content,
        points: newPoint.points,
        date: new Date().toISOString().split('T')[0],
      });
      setNewPoint({ category: '阅读', content: '', points: 5 });
      setShowAddModal(false);
    }
  };

  return (
    <Layout>
      {/* 标题和添加按钮 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'ZCOOL KuaiLe, cursive' }}>
            积分管理
          </h1>
          <p className="text-gray-500 mt-1">记录学习成果，激励孩子进步</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          添加积分
        </button>
      </div>

      {/* AI激励建议 */}
      {advices.length > 0 && (
        <div className="mb-6">
          {advices.map((advice, index) => (
            <AIAdviceCard key={index} type="points" content={advice} />
          ))}
        </div>
      )}

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索积分记录..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
          >
            <option value="">全部分类</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 积分列表表格 */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-orange-50 to-pink-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">分类</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">内容</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">本次积分</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">总积分</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">日期</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPoints.map((point) => (
                <tr key={point.id} className="hover:bg-orange-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-orange-100 to-pink-100 text-orange-700 text-sm font-medium">
                      <Star className="w-4 h-4" />
                      {point.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{point.content}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold">
                      +{point.points}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-gray-800">{point.totalPoints}</span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-500">{point.date}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deletePoint(point.id)}
                        className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPoints.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Star className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>暂无积分记录</p>
          </div>
        )}
      </div>

      {/* 添加积分弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-orange-500" />
              添加积分
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
                <select
                  value={newPoint.category}
                  onChange={(e) => setNewPoint({ ...newPoint, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">内容</label>
                <input
                  type="text"
                  value={newPoint.content}
                  onChange={(e) => setNewPoint({ ...newPoint, content: e.target.value })}
                  placeholder="例如：阅读《三国演义》第5回"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">积分</label>
                <input
                  type="number"
                  value={newPoint.points}
                  onChange={(e) => setNewPoint({ ...newPoint, points: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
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
                onClick={handleAddPoint}
                className="flex-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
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