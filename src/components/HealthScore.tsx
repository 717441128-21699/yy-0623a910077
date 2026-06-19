import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import DepartmentCard from './DepartmentCard';
import { departments } from '../data/mockData';

const HealthScore = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white shadow-lg">
          <Activity size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800" style={{ fontFamily: "'ZCOOL KuaiLe', cursive" }}>
            耗材健康分
          </h2>
          <p className="text-sm text-slate-500">各科室耗材状态一目了然，红黄绿三色预警</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {departments.map((dept, index) => (
          <DepartmentCard key={dept.id} department={dept} index={index} />
        ))}
      </div>
    </motion.section>
  );
};

export default HealthScore;
