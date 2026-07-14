## 1. 架构设计
```mermaid
flowchart TB
    subgraph Frontend["前端"]
        A["React 18 + TypeScript"]
        B["Tailwind CSS 3"]
        C["React Router DOM"]
        D["Zustand状态管理"]
        E["Lucide React图标"]
    end
    
    subgraph Data["数据层"]
        F["Mock数据"]
        G["LocalStorage持久化"]
    end
    
    subgraph AI["AI能力模拟"]
        H["AI建议生成器"]
        I["趋势分析模块"]
        J["推荐算法"]
    end
    
    Frontend --> Data
    Frontend --> AI
```

## 2. 技术描述
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 6
- **样式框架**: Tailwind CSS 3
- **路由管理**: React Router DOM 6
- **状态管理**: Zustand
- **图标库**: Lucide React
- **数据存储**: Mock数据 + LocalStorage持久化
- **UI组件**: 自定义组件 + Tailwind样式

## 3. 路由定义
| 路由 | 用途 | 组件 |
|------|------|------|
| / | 首页仪表盘 | Dashboard |
| /points | 积分管理 | Points |
| /books | 书籍管理 | Books |
| /plans | 学习计划 | Plans |
| /mistakes | 错题管理 | Mistakes |

## 4. 数据模型

### 4.1 积分记录模型
```typescript
interface PointRecord {
  id: string;
  category: string;
  content: string;
  points: number;
  totalPoints: number;
  date: string;
  createdAt: string;
}
```

### 4.2 书籍模型
```typescript
interface Book {
  id: string;
  category: string;
  title: string;
  purchaseChannel: string;
  purchaseDate: string;
  cover?: string;
}
```

### 4.3 学习计划模型
```typescript
interface StudyPlan {
  id: string;
  subject: string;
  milestone: string;
  content: string;
  method: string;
  createdAt: string;
}

interface DailyPlanItem {
  id: string;
  planId: string;
  taskName: string;
  taskContent: string;
  resourceLink?: string;
  completed: boolean;
  date: string;
}
```

### 4.4 错题模型
```typescript
interface Mistake {
  id: string;
  subject: string;
  knowledgePoint: string;
  question: string;
  answer: string;
  analysis: string;
  date: string;
}
```

### 4.5 AI建议模型
```typescript
interface AIAdvice {
  id: string;
  type: 'points' | 'books' | 'plans' | 'mistakes';
  content: string;
  action?: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
}
```

## 5. 项目结构
```
src/
├── components/          # 通用组件
│   ├── Layout/          # 布局组件
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── index.tsx
│   ├── Card/            # 卡片组件
│   │   ├── StatCard.tsx
│   │   ├── PlanCard.tsx
│   │   └── AIAdviceCard.tsx
│   ├── Form/            # 表单组件
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Button.tsx
│   └── Chart/           # 图表组件
│       └── ProgressChart.tsx
├── pages/               # 页面组件
│   ├── Dashboard.tsx    # 首页仪表盘
│   ├── Points.tsx       # 积分管理
│   ├── Books.tsx        # 书籍管理
│   ├── Plans.tsx        # 学习计划
│   └── Mistakes.tsx     # 错题管理
├── stores/              # Zustand状态管理
│   ├── pointsStore.ts
│   ├── booksStore.ts
│   ├── plansStore.ts
│   ├── mistakesStore.ts
│   └── aiStore.ts
├── data/                # Mock数据
│   └── mockData.ts
├── utils/               # 工具函数
│   ├── aiAdvice.ts      # AI建议生成
│   └── storage.ts       # LocalStorage操作
├── types/               # TypeScript类型定义
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 开发环境配置
- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Vite 6 + React + TypeScript模板

## 7. 运行脚本
| 脚本 | 用途 |
|------|------|
| pnpm dev | 启动开发服务器 |
| pnpm build | 构建生产版本 |
| pnpm preview | 预览生产版本 |
| pnpm lint | 代码检查 |