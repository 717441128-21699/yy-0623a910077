import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, AlertCircle, Clock, Package, Check, CheckCircle2 } from 'lucide-react';
import type { BasketItem as BasketItemType, UrgencyLevel } from '../types';
import { basketItems as initialBasketItems } from '../data/mockData';
import BasketItem from './BasketItem';

const tabs: { id: UrgencyLevel; label: string; icon: typeof AlertCircle; color: string }[] = [
  { id: 'critical', label: '影响接诊', icon: AlertCircle, color: 'text-red-600 bg-red-50 border-red-200' },
  { id: 'can_wait', label: '可等促销', icon: Clock, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { id: 'consume_first', label: '建议消耗完再买', icon: Package, color: 'text-blue-600 bg-blue-50 border-blue-200' },
];

const PurchaseBasket = () => {
  const [activeTab, setActiveTab] = useState<UrgencyLevel>('critical');
  const [items, setItems] = useState<BasketItemType[]>(initialBasketItems);
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredItems = items.filter(item => item.urgency === activeTab);
  const selectedItems = items.filter(item => item.selected);
  const totalAmount = selectedItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const totalSelectedCount = selectedItems.reduce((sum, item) => sum + item.quantity, 0);

  const getTabCount = (urgency: UrgencyLevel) => items.filter(i => i.urgency === urgency).length;
  const getSelectedCount = (urgency: UrgencyLevel) => items.filter(i => i.urgency === urgency && i.selected).length;

  const handleToggleSelect = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemove = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSelectAllInTab = () => {
    const allSelected = filteredItems.every(item => item.selected);
    setItems(prev => prev.map(item => 
      item.urgency === activeTab ? { ...item, selected: !allSelected } : item
    ));
  };

  const handleConfirm = () => {
    if (selectedItems.length === 0) return;
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setItems(prev => prev.filter(item => !item.selected));
    }, 2000);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden relative"
    >
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-emerald-500/95 z-20 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <CheckCircle2 size={80} className="text-white mb-4" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white text-2xl font-bold"
            >
              采购确认成功！
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 mt-2"
            >
              已向供应商发送 {totalSelectedCount} 件商品的订单
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl text-white shadow-lg">
              <ShoppingCart size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800" style={{ fontFamily: "'ZCOOL KuaiLe', cursive" }}>
                本周采购篮
              </h2>
              <p className="text-sm text-slate-500">智能分类，采购决策更轻松</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">已选商品</div>
            <div className="text-2xl font-bold text-violet-600">{selectedItems.length} 件</div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const count = getTabCount(tab.id);
            const selectedCount = getSelectedCount(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? `${tab.color} border-2 shadow-md`
                    : 'bg-slate-50 text-slate-600 border-2 border-transparent hover:bg-slate-100'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
                <span className={`text-sm px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/50' : 'bg-white'
                }`}>
                  {selectedCount > 0 ? `${selectedCount}/${count}` : count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 max-h-[400px] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-500">
            共 {filteredItems.length} 个品项
          </span>
          <button
            onClick={handleSelectAllInTab}
            className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
          >
            <Check size={14} />
            {filteredItems.every(item => item.selected) ? '取消全选' : '全选此分类'}
          </button>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <div className="space-y-3">
              {filteredItems.map((item, index) => (
                <BasketItem
                  key={item.id}
                  item={item}
                  index={index}
                  onToggleSelect={handleToggleSelect}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-slate-400"
            >
              <Package size={48} className="mx-auto mb-3 opacity-50" />
              <p>这个分类暂无采购需求</p>
              <p className="text-sm mt-1">做得不错，库存管理得很好！</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-gradient-to-r from-slate-50 to-violet-50 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-slate-500">合计金额</div>
            <div className="text-3xl font-bold text-slate-800">
              ¥{totalAmount.toFixed(2)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">商品总数</div>
            <div className="text-xl font-semibold text-slate-700">
              {totalSelectedCount} 件
            </div>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          disabled={selectedItems.length === 0}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
            selectedItems.length > 0
              ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {selectedItems.length > 0 
            ? `📦 一键确认采购 (${selectedItems.length}件)`
            : '请先选择要采购的商品'
          }
        </button>
      </div>
    </motion.section>
  );
};

export default PurchaseBasket;
