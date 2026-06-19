## 1. 架构设计

```mermaid
graph TD
    A["React 前端应用"] --> B["组件层"]
    B --> B1["Header 顶部概览"]
    B --> B2["HealthScore 耗材健康分"]
    B --> B3["PurchaseBasket 本周采购篮"]
    B --> B4["SupplierRating 供应商表现"]
    A --> C["数据层"]
    C --> C1["Mock 数据 (mockData.ts)"]
    C --> C2["状态管理 (React Hooks)"]
    A --> D["样式层"]
    D --> D1["Tailwind CSS 3"]
    D --> D2["CSS 变量 & 动画"]
```

## 2. 技术描述
- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **动画方案**：CSS 动画 + framer-motion
- **图标方案**：Lucide React + 原生 emoji
- **字体方案**：Google Fonts (ZCOOL KuaiLe 标题 + Noto Sans SC 正文)
- **数据来源**：前端 Mock 数据，无需后端

## 3. 目录结构

```
src/
├── components/
│   ├── Header.tsx              # 顶部概览组件
│   ├── HealthScore.tsx         # 耗材健康分模块
│   ├── DepartmentCard.tsx      # 科室卡片组件
│   ├── PurchaseBasket.tsx      # 本周采购篮模块
│   ├── BasketItem.tsx          # 采购篮品项组件
│   └── SupplierRating.tsx      # 供应商表现模块
├── data/
│   └── mockData.ts             # Mock 数据
├── types/
│   └── index.ts                # TypeScript 类型定义
├── hooks/
│   └── useAnimatedNumber.ts    # 数字动画 Hook
├── App.tsx                     # 主应用组件
├── main.tsx                    # 入口文件
└── index.css                   # 全局样式 & Tailwind 配置
```

## 4. 路由定义
| 路由 | 用途 |
|------|------|
| / | 订货看板主页（单页应用，无其他路由） |

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    DEPARTMENT {
        string id
        string name
        string emoji
        number healthScore
        string status
        Alert[] alerts
    }
    
    ALERT {
        string id
        string type
        string description
        string severity
    }
    
    BASKET_ITEM {
        string id
        string name
        string category
        number quantity
        number unitPrice
        string urgency
        boolean selected
    }
    
    SUPPLIER {
        string id
        string name
        number onTimeRate
        number returnRate
        number priceStability
        number overallScore
        string rating
    }
```

### 5.2 TypeScript 类型定义

```typescript
// 耗材状态类型
type HealthStatus = 'good' | 'warning' | 'danger';

// 告警类型
interface Alert {
  id: string;
  type: 'consumption' | 'stock' | 'expiry';
  description: string;
  severity: 'high' | 'medium' | 'low';
}

// 科室信息
interface Department {
  id: string;
  name: string;
  emoji: string;
  healthScore: number;
  status: HealthStatus;
  alerts: Alert[];
}

// 采购紧急程度
type UrgencyLevel = 'critical' | 'can_wait' | 'consume_first';

// 采购篮品项
interface BasketItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  urgency: UrgencyLevel;
  selected: boolean;
  department: string;
}

// 供应商信息
interface Supplier {
  id: string;
  name: string;
  onTimeRate: number;      // 准时率 0-100
  returnRate: number;      // 退换货次数（反向指标，越低越好）
  priceStability: number;  // 价格稳定性 0-100
  overallScore: number;    // 综合评分 0-100
  rating: 'excellent' | 'good' | 'average' | 'poor';
  categories: string[];    // 供应品类
}
```

### 5.3 Mock 数据结构
```typescript
// mockData.ts 中将包含：
// - 3个科室数据（洁牙区、正畸区、种植区）
// - 8-10个采购篮品项，分布在3个紧急程度分类中
// - 3-4个供应商数据
```
