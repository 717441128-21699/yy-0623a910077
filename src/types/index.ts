export type HealthStatus = 'good' | 'warning' | 'danger';

export type AlertType = 'consumption' | 'stock' | 'expiry';

export type AlertSeverity = 'high' | 'medium' | 'low';

export interface Alert {
  id: string;
  type: AlertType;
  description: string;
  severity: AlertSeverity;
}

export interface Department {
  id: string;
  name: string;
  emoji: string;
  healthScore: number;
  status: HealthStatus;
  alerts: Alert[];
}

export type UrgencyLevel = 'critical' | 'can_wait' | 'consume_first';

export interface BasketItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  urgency: UrgencyLevel;
  selected: boolean;
  department: string;
}

export type SupplierRating = 'excellent' | 'good' | 'average' | 'poor';

export interface Supplier {
  id: string;
  name: string;
  onTimeRate: number;
  returnRate: number;
  priceStability: number;
  overallScore: number;
  rating: SupplierRating;
  categories: string[];
}
