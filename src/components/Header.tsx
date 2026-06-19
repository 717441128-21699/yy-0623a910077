import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { getOverallHealthScore } from '../data/mockData';

const Header = () => {
  const overallScore = getOverallHealthScore();
  const animatedScore = useAnimatedNumber(overallScore, 1500, 300);
  
  const today = new Date();
  const dateStr = today.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return '早上好，今天也要元气满满哦！';
    if (hour < 18) return '下午好，来看看诊所的耗材状况吧！';
    return '晚上好，辛苦一天了，顺便看看采购清单~';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'from-emerald-400 to-emerald-600';
    if (score >= 60) return 'from-amber-400 to-amber-600';
    return 'from-red-400 to-red-600';
  };

  const circumference = 2 * Math.PI * 45;
  const progress = (animatedScore / 100) * circumference;
  const dashOffset = circumference - progress;

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white py-6 px-8 rounded-3xl mb-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="text-3xl">🦷</span>
            <h1 className="text-2xl font-bold tracking-wide" style={{ fontFamily: "'ZCOOL KuaiLe', cursive" }}>
              悦齿口腔 · 订货看板
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-300 text-sm flex items-center gap-2 mb-3"
          >
            <Calendar size={16} />
            {dateStr}
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-cyan-300 text-sm flex items-center gap-1"
          >
            <Sparkles size={14} className="animate-pulse" />
            {getGreeting()}
          </motion.p>
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', delay: 0.5, stiffness: 200, damping: 20 }}
          className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20"
        >
          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="8"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={`url(#gradient-${overallScore})`}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id={`gradient-${overallScore}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={overallScore >= 80 ? '#34d399' : overallScore >= 60 ? '#fbbf24' : '#f87171'} />
                  <stop offset="100%" stopColor={overallScore >= 80 ? '#10b981' : overallScore >= 60 ? '#f59e0b' : '#ef4444'} />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor(animatedScore)}`}>
                {animatedScore}
              </span>
              <span className="text-xs text-slate-300">健康分</span>
            </div>
          </div>
          
          <div>
            <p className="text-sm text-slate-300 mb-1">整体耗材健康度</p>
            <p className={`text-lg font-bold bg-gradient-to-r ${getScoreBg(overallScore)} bg-clip-text text-transparent`}>
              {overallScore >= 80 ? '🎉 运行良好' : overallScore >= 60 ? '⚠️ 需要关注' : '🚨 急需补货'}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
