import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, Check } from 'lucide-react';
import type { BasketItem as BasketItemType } from '../types';
import { getUrgencyLabel } from '../data/mockData';

interface BasketItemProps {
  item: BasketItemType;
  index: number;
  onToggleSelect: (id: string) => void;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

const BasketItem = ({ item, index, onToggleSelect, onQuantityChange, onRemove }: BasketItemProps) => {
  const urgency = getUrgencyLabel(item.urgency);
  const totalPrice = item.quantity * item.unitPrice;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
        item.selected 
          ? 'bg-blue-50 border-blue-200' 
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSelect(item.id);
        }}
        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
          item.selected
            ? 'bg-blue-500 border-blue-500 text-white'
            : 'border-slate-300 hover:border-blue-400'
        }`}
      >
        {item.selected && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-semibold text-slate-800 truncate">{item.name}</h4>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${urgency.color}`}>
            {urgency.label}
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="bg-slate-100 px-2 py-0.5 rounded">{item.category}</span>
          <span>{item.department}</span>
          <span>¥{item.unitPrice.toFixed(2)}/件</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center bg-slate-100 rounded-lg overflow-hidden">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (item.quantity > 1) {
                onQuantityChange(item.id, item.quantity - 1);
              }
            }}
            className="p-2 hover:bg-slate-200 transition-colors disabled:opacity-40"
            disabled={item.quantity <= 1}
          >
            <Minus size={16} className="text-slate-600" />
          </button>
          <span className="w-10 text-center font-semibold text-slate-700">{item.quantity}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuantityChange(item.id, item.quantity + 1);
            }}
            className="p-2 hover:bg-slate-200 transition-colors"
          >
            <Plus size={16} className="text-slate-600" />
          </button>
        </div>

        <div className="text-right min-w-[80px]">
          <div className="font-bold text-slate-800">¥{totalPrice.toFixed(2)}</div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(item.id);
          }}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default BasketItem;
