import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Star, BookOpen, Calendar, AlertCircle, Sparkles } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/', icon: Home, label: '首页', color: 'from-orange-400 to-pink-500' },
  { path: '/points', icon: Star, label: '积分', color: 'from-yellow-400 to-orange-500' },
  { path: '/books', icon: BookOpen, label: '书籍', color: 'from-cyan-400 to-blue-500' },
  { path: '/plans', icon: Calendar, label: '计划', color: 'from-purple-400 to-pink-500' },
  { path: '/mistakes', icon: AlertCircle, label: '错题', color: 'from-red-400 to-orange-500' },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-cyan-50">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 text-transparent bg-clip-text" style={{ fontFamily: 'ZCOOL KuaiLe, cursive' }}>
                学霸养成记
              </h1>
            </Link>
            <div className="text-sm text-gray-500 bg-orange-100 px-4 py-2 rounded-full">
              🎯 让学习成为习惯
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* 底部导航栏 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-orange-100 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around items-center py-2">
            {navItems.map(({ path, icon: Icon, label, color }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r ' + color + ' text-white shadow-lg transform scale-105' 
                      : 'text-gray-500 hover:bg-orange-50'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'animate-bounce' : ''}`} />
                  <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 底部留白 */}
      <div className="h-24" />
    </div>
  );
}