import { motion } from 'framer-motion';
import { TrendingUp, RefreshCw, DollarSign, Star, Store, Award, AlertTriangle } from 'lucide-react';
import { suppliers, getRatingLabel } from '../data/mockData';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import type { Supplier } from '../types';

interface ScoreBarProps {
  label: string;
  value: number;
  icon: typeof TrendingUp;
  isReverse?: boolean;
  delay: number;
}

const ScoreBar = ({ label, value, icon: Icon, isReverse = false, delay }: ScoreBarProps) => {
  const animatedValue = useAnimatedNumber(value, 1000, delay);
  const displayValue = isReverse ? (100 - value) : value;
  
  const getColor = (val: number) => {
    const actualVal = isReverse ? (100 - val) : val;
    if (actualVal >= 85) return 'from-emerald-400 to-emerald-600';
    if (actualVal >= 70) return 'from-blue-400 to-blue-600';
    if (actualVal >= 55) return 'from-amber-400 to-amber-600';
    return 'from-red-400 to-red-600';
  };

  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <Icon size={14} className="text-slate-500" />
          <span className="text-sm text-slate-600">{label}</span>
        </div>
        <span className="text-sm font-semibold text-slate-700">{displayValue}%</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${getColor(value)} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${isReverse ? (100 - value) : value}%` }}
          transition={{ duration: 1, delay: delay / 1000, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

interface SupplierCardProps {
  supplier: Supplier;
  index: number;
}

const SupplierCard = ({ supplier, index }: SupplierCardProps) => {
  const rating = getRatingLabel(supplier.rating);
  const animatedScore = useAnimatedNumber(supplier.overallScore, 1200, 600 + index * 200);

  const getStars = (score: number) => {
    const fullStars = Math.floor(score / 20);
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < fullStars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
      />
    ));
  };

  const getRecommendation = () => {
    if (supplier.rating === 'excellent') {
      return { text: '推荐合作 ✅', color: 'bg-emerald-100 text-emerald-700' };
    }
    if (supplier.rating === 'good') {
      return { text: '继续保持 👍', color: 'bg-blue-100 text-blue-700' };
    }
    if (supplier.rating === 'average') {
      return { text: '考虑备选 ⚠️', color: 'bg-amber-100 text-amber-700' };
    }
    return { text: '建议更换 ❌', color: 'bg-red-100 text-red-700' };
  };

  const recommendation = getRecommendation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 + index * 0.15 }}
      className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.7 + index * 0.15 }}
            className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center text-white text-xl"
          >
            <Store size={24} />
          </motion.div>
          <div>
            <h3 className="font-bold text-slate-800">{supplier.name}</h3>
            <div className="flex items-center gap-1 mt-0.5">
              {getStars(supplier.overallScore)}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold bg-gradient-to-br from-slate-700 to-slate-900 bg-clip-text text-transparent">
            {animatedScore}
          </div>
          <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${recommendation.color} mt-1`}>
            {recommendation.text}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex flex-wrap gap-1.5">
          {supplier.categories.map((cat, i) => (
            <span 
              key={i}
              className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-t border-slate-100 pt-4">
        <ScoreBar
          label="准时率"
          value={supplier.onTimeRate}
          icon={TrendingUp}
          delay={800 + index * 200}
        />
        <ScoreBar
          label="退换货率（越低越好）"
          value={supplier.returnRate * 5}
          icon={RefreshCw}
          isReverse
          delay={1000 + index * 200}
        />
        <ScoreBar
          label="价格稳定性"
          value={supplier.priceStability}
          icon={DollarSign}
          delay={1200 + index * 200}
        />
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Award size={16} className={`${rating.color}`} />
          <span className={`text-sm font-semibold ${rating.color}`}>{rating.label}</span>
        </div>
        {supplier.rating === 'poor' && (
          <div className="flex items-center gap-1 text-xs text-red-500">
            <AlertTriangle size={12} />
            <span>建议寻找替代供应商</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const SupplierRating = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="mt-8"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white shadow-lg">
          <Star size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800" style={{ fontFamily: "'ZCOOL KuaiLe', cursive" }}>
            供应商表现
          </h2>
          <p className="text-sm text-slate-500">多维度评分，帮您选择靠谱的合作伙伴</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {suppliers.map((supplier, index) => (
          <SupplierCard key={supplier.id} supplier={supplier} index={index} />
        ))}
      </div>
    </motion.section>
  );
};

export default SupplierRating;
