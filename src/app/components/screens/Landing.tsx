import { motion } from "motion/react";
import { ArrowRight, Store, Bike } from "lucide-react";
import { useNavigate } from "react-router";

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#E53935] text-white p-6 justify-center items-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="w-24 h-24 bg-white text-[#E53935] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-900/20">
          <Bike size={48} strokeWidth={2.5} />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Swifthaul</h1>
        <p className="text-red-100 text-sm font-medium">Fast. Local. Reliable.</p>
      </motion.div>

      <div className="space-y-4 w-full max-w-sm">
        <p className="text-center text-red-100 text-sm mb-6 uppercase tracking-wider font-semibold">Choose prototype</p>
        
        <button
          onClick={() => navigate("/business/onboarding")}
          className="w-full bg-white text-gray-900 rounded-2xl p-5 flex items-center justify-between hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="bg-red-50 p-3 rounded-xl text-[#E53935]">
              <Store size={24} />
            </div>
            <div className="text-left">
              <h2 className="font-semibold text-lg">Business App</h2>
              <p className="text-gray-500 text-xs mt-0.5">For merchants & shops</p>
            </div>
          </div>
          <ArrowRight className="text-gray-300" />
        </button>

        <button
          onClick={() => navigate("/rider/login")}
          className="w-full bg-red-800/40 border border-red-500/30 text-white rounded-2xl p-5 flex items-center justify-between hover:bg-red-800/60 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg backdrop-blur-sm"
        >
          <div className="flex items-center gap-4">
            <div className="bg-red-900/50 p-3 rounded-xl text-white">
              <Bike size={24} />
            </div>
            <div className="text-left">
              <h2 className="font-semibold text-lg">Rider App</h2>
              <p className="text-red-200 text-xs mt-0.5">For delivery partners</p>
            </div>
          </div>
          <ArrowRight className="text-red-300" />
        </button>
      </div>
    </div>
  );
}
