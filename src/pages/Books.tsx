import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, BookOpen } from 'lucide-react';
import Layout from '@/components/Layout';
import AIAdviceCard from '@/components/Card/AIAdviceCard';
import { useBooksStore } from '@/stores/booksStore';
import { generateBookRecommendations } from '@/utils/aiAdvice';

const bookCategories = ['文学名著', '童话故事', '科普读物', '历史传记', '作文辅导', '其他'];

export default function Books() {
  const { books, addBook, deleteBook } = useBooksStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newBook, setNewBook] = useState({
    category: '文学名著',
    title: '',
    purchaseChannel: '京东',
    purchaseDate: new Date().toISOString().split('T')[0],
  });

  const recommendations = generateBookRecommendations(books, '5');

  const filteredBooks = books.filter(b =>
    b.title.includes(searchTerm) || b.category.includes(searchTerm)
  );

  const handleAddBook = () => {
    if (newBook.title.trim()) {
      addBook(newBook);
      setNewBook({
        category: '文学名著',
        title: '',
        purchaseChannel: '京东',
        purchaseDate: new Date().toISOString().split('T')[0],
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
            书籍管理
          </h1>
          <p className="text-gray-500 mt-1">记录阅读书籍，AI智能推荐</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          添加书籍
        </button>
      </div>

      {/* AI推荐 */}
      {recommendations.length > 0 && (
        <div className="mb-6 space-y-4">
          {recommendations.map((rec, index) => (
            <AIAdviceCard key={index} type="books" content={rec} />
          ))}
        </div>
      )}

      {/* 搜索 */}
      <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索书籍..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
          />
        </div>
      </div>

      {/* 书籍网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group"
          >
            <div className="h-40 bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 text-xs font-medium">
                    {book.category}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteBook(book.id)}
                    className="p-1.5 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{book.title}</h3>
              <div className="space-y-1 text-sm text-gray-500">
                <p>购买渠道：{book.purchaseChannel}</p>
                <p>购买日期：{book.purchaseDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-400">暂无书籍记录</p>
        </div>
      )}

      {/* 添加书籍弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-cyan-500" />
              添加书籍
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">图书分类</label>
                <select
                  value={newBook.category}
                  onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
                >
                  {bookCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">书名</label>
                <input
                  type="text"
                  value={newBook.title}
                  onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                  placeholder="请输入书名"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">购买渠道</label>
                <input
                  type="text"
                  value={newBook.purchaseChannel}
                  onChange={(e) => setNewBook({ ...newBook, purchaseChannel: e.target.value })}
                  placeholder="例如：京东、当当、书店"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">购买日期</label>
                <input
                  type="date"
                  value={newBook.purchaseDate}
                  onChange={(e) => setNewBook({ ...newBook, purchaseDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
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
                onClick={handleAddBook}
                className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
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