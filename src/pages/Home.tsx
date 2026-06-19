import Header from '../components/Header';
import HealthScore from '../components/HealthScore';
import PurchaseBasket from '../components/PurchaseBasket';
import SupplierRating from '../components/SupplierRating';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-200 rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header />
        <HealthScore />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PurchaseBasket />
          <div className="lg:col-span-1">
            <SupplierRating />
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-slate-400">
          <p>🦷 悦齿口腔订货看板 · 让耗材管理更轻松</p>
        </footer>
      </div>
    </div>
  );
}