import type { Department, BasketItem, Supplier } from '../types';

export const departments: Department[] = [
  {
    id: '1',
    name: '洁牙区',
    emoji: '🦷',
    healthScore: 85,
    status: 'good',
    alerts: [
      { id: 'a1', type: 'stock', description: '抛光膏库存偏低，还剩12支', severity: 'low' }
    ]
  },
  {
    id: '2',
    name: '正畸区',
    emoji: '🦿',
    healthScore: 62,
    status: 'warning',
    alerts: [
      { id: 'a2', type: 'consumption', description: '正畸托槽消耗比上周快30%', severity: 'medium' },
      { id: 'a3', type: 'expiry', description: '某批结扎丝将在15天后过期', severity: 'medium' }
    ]
  },
  {
    id: '3',
    name: '种植区',
    emoji: '🌱',
    healthScore: 38,
    status: 'danger',
    alerts: [
      { id: 'a4', type: 'consumption', description: '手术缝线消耗快，本周已用35包', severity: 'high' },
      { id: 'a5', type: 'stock', description: '临时冠材料库存低，仅剩3套', severity: 'high' },
      { id: 'a6', type: 'expiry', description: '某批乳胶手套7天后过期（20盒）', severity: 'high' }
    ]
  }
];

export const basketItems: BasketItem[] = [
  { id: 'b1', name: '手术缝线（可吸收）', category: '缝合材料', quantity: 20, unitPrice: 45, urgency: 'critical', selected: true, department: '种植区' },
  { id: 'b2', name: '临时冠材料套装', category: '修复材料', quantity: 5, unitPrice: 280, urgency: 'critical', selected: true, department: '种植区' },
  { id: 'b3', name: '乳胶手套（M号）', category: '防护用品', quantity: 30, unitPrice: 18, urgency: 'critical', selected: true, department: '种植区' },
  { id: 'b4', name: '正畸托槽（金属）', category: '正畸材料', quantity: 15, unitPrice: 120, urgency: 'can_wait', selected: true, department: '正畸区' },
  { id: 'b5', name: '结扎丝（0.25mm）', category: '正畸材料', quantity: 10, unitPrice: 35, urgency: 'can_wait', selected: false, department: '正畸区' },
  { id: 'b6', name: '抛光膏（薄荷味）', category: '洁牙材料', quantity: 24, unitPrice: 28, urgency: 'can_wait', selected: true, department: '洁牙区' },
  { id: 'b7', name: '一次性口腔检查盘', category: '耗材', quantity: 500, unitPrice: 3.5, urgency: 'consume_first', selected: false, department: '通用' },
  { id: 'b8', name: '高速手机车针', category: '设备配件', quantity: 30, unitPrice: 55, urgency: 'consume_first', selected: false, department: '通用' },
  { id: 'b9', name: '印模材料（藻酸盐）', category: '修复材料', quantity: 8, unitPrice: 95, urgency: 'consume_first', selected: false, department: '修复科' }
];

export const suppliers: Supplier[] = [
  {
    id: 's1',
    name: '康泰医疗耗材',
    onTimeRate: 96,
    returnRate: 2,
    priceStability: 92,
    overallScore: 94,
    rating: 'excellent',
    categories: ['种植材料', '修复材料', '防护用品']
  },
  {
    id: 's2',
    name: '正畸优品',
    onTimeRate: 88,
    returnRate: 5,
    priceStability: 78,
    overallScore: 82,
    rating: 'good',
    categories: ['正畸材料', '矫治器']
  },
  {
    id: 's3',
    name: '洁丽康牙科耗材',
    onTimeRate: 75,
    returnRate: 12,
    priceStability: 65,
    overallScore: 68,
    rating: 'average',
    categories: ['洁牙材料', '一次性耗材']
  },
  {
    id: 's4',
    name: '齿科设备总汇',
    onTimeRate: 62,
    returnRate: 18,
    priceStability: 55,
    overallScore: 58,
    rating: 'poor',
    categories: ['设备配件', '工具']
  }
];

export const getOverallHealthScore = (): number => {
  const total = departments.reduce((sum, d) => sum + d.healthScore, 0);
  return Math.round(total / departments.length);
};

export const getUrgencyLabel = (urgency: string): { label: string; color: string } => {
  switch (urgency) {
    case 'critical':
      return { label: '影响接诊', color: 'text-red-600 bg-red-50' };
    case 'can_wait':
      return { label: '可等促销', color: 'text-amber-600 bg-amber-50' };
    case 'consume_first':
      return { label: '建议消耗完再买', color: 'text-blue-600 bg-blue-50' };
    default:
      return { label: urgency, color: 'text-gray-600 bg-gray-50' };
  }
};

export const getStatusConfig = (status: string): { bg: string; text: string; label: string; dot: string } => {
  switch (status) {
    case 'good':
      return { bg: 'bg-emerald-50', text: 'text-emerald-700', label: '状态良好', dot: 'bg-emerald-500' };
    case 'warning':
      return { bg: 'bg-amber-50', text: 'text-amber-700', label: '需要关注', dot: 'bg-amber-500' };
    case 'danger':
      return { bg: 'bg-red-50', text: 'text-red-700', label: '紧急处理', dot: 'bg-red-500' };
    default:
      return { bg: 'bg-gray-50', text: 'text-gray-700', label: '未知', dot: 'bg-gray-500' };
  }
};

export const getAlertTypeLabel = (type: string): { label: string; emoji: string } => {
  switch (type) {
    case 'consumption':
      return { label: '消耗异常', emoji: '📈' };
    case 'stock':
      return { label: '库存偏低', emoji: '📦' };
    case 'expiry':
      return { label: '临近效期', emoji: '⏰' };
    default:
      return { label: type, emoji: '⚠️' };
  }
};

export const getRatingLabel = (rating: string): { label: string; color: string } => {
  switch (rating) {
    case 'excellent':
      return { label: '优秀 🌟', color: 'text-emerald-600' };
    case 'good':
      return { label: '良好 👍', color: 'text-blue-600' };
    case 'average':
      return { label: '一般 ⚠️', color: 'text-amber-600' };
    case 'poor':
      return { label: '较差 ❌', color: 'text-red-600' };
    default:
      return { label: rating, color: 'text-gray-600' };
  }
};
