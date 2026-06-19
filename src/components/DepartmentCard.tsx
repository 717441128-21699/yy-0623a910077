import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, AlertTriangle, AlertCircle, AlertOctagon } from 'lucide-react';
import type { Department } from '../types';
import { getStatusConfig, getAlertTypeLabel } from '../data/mockData';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';

interface DepartmentCardProps {
  department: Department;
  index: number;
}

const DepartmentCard = ({ department, index }: DepartmentCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = getStatusConfig(department.status);
  const animatedScore = useAnimatedNumber(department.healthScore, 1200, 400 + index * 200);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertOctagon size={16} className="text-red-500 flex-shrink-0" />;
      case 'medium':
        return <AlertTriangle size={16} className="text-amber-500 flex-shrink-0" />;
      default:
        return <AlertCircle size={16} className="text-blue-500 flex-shrink-0" />;
    }
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const hasDanger = department.status === 'danger' || department.status === 'warning';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
      className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
        hasDanger ? 'cursor-pointer' : ''
      }`}
      onClick={() => hasDanger && setIsExpanded(!isExpanded)}
    >
      <div className={`${config.bg} p-6 relative`}>
        {department.status === 'danger' && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full"
          />
        )}

        <div className="flex items-start justify-between mb-4">
          <div>
            <motion.span 
              className="text-4xl block mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.5 + index * 0.15 }}
            >
              {department.emoji}
            </motion.span>
            <h3 className="text-lg font-bold text-slate-800">{department.name}</h3>
          </div>
          <div className="text-right">
            <span className={`text-4xl font-bold ${config.text}`}>
              {animatedScore}
            </span>
            <span className={`text-sm ${config.text} opacity-70`}>/100</span>
          </div>
        </div>

        <div className="h-2 bg-white/50 rounded-full overflow-hidden mb-3">
          <motion.div
            className={`h-full ${getProgressColor(department.healthScore)} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${department.healthScore}%` }}
            transition={{ duration: 1, delay: 0.6 + index * 0.15, ease: 'easeOut' }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${config.dot} ${
              department.status === 'danger' ? 'animate-pulse' : ''
            }`} />
            <span className={`text-sm font-medium ${config.text}`}>
              {config.label}
            </span>
          </div>
          {hasDanger && (
            <motion.div
              animate={{ y: isExpanded ? 2 : 0 }}
              transition={{ duration: 0.2 }}
              className={`flex items-center gap-1 text-sm ${config.text} opacity-70`}
            >
              <span>{department.alerts.length}个问题</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
              />
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && hasDanger && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="p-4 space-y-3">
              {department.alerts.map((alert, alertIndex) => {
                const alertType = getAlertTypeLabel(alert.type);
                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: alertIndex * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{alertType.emoji}</span>
                        <span className="text-sm font-semibold text-slate-700">
                          {alertType.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{alert.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DepartmentCard;
