import { Sparkles, ChevronRight } from 'lucide-react';

interface AIAdviceCardProps {
  type: 'points' | 'books' | 'plans' | 'mistakes';
  content: string;
  action?: string;
  onAction?: () => void;
}

const typeConfig = {
  points: { icon: '🌟', label: '积分建议', color: 'from-yellow-400 to-orange-500' },
  books: { icon: '📚', label: '书籍推荐', color: 'from-cyan-400 to-blue-500' },
  plans: { icon: '📅', label: '计划建议', color: 'from-purple-400 to-pink-500' },
  mistakes: { icon: '📝', label: '错题分析', color: 'from-red-400 to-orange-500' },
};

export default function AIAdviceCard({ type, content, action, onAction }: AIAdviceCardProps) {
  const config = typeConfig[type];

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-5 shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-2xl shadow-lg`}>
          {config.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-xs font-medium text-purple-600">{config.label}</span>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">{content}</p>
          {action && (
            <button 
              onClick={onAction}
              className="mt-3 flex items-center gap-1 text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors"
            >
              {action}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}