import { motion } from "motion/react";
import { Navigation, Phone, MapPin, CheckCircle, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router";
import { MapPlaceholder } from "../../ui/MapPlaceholder";

export function RiderActive() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="flex-1 relative">
        <MapPlaceholder height="h-full rounded-none" />
        
        {/* Navigation Floating Action Button */}
        <div className="absolute top-6 right-6 z-20">
          <button className="w-14 h-14 bg-[#E53935] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(229,57,53,0.4)] border-4 border-white/20 backdrop-blur-sm animate-pulse hover:bg-red-700 transition-colors">
            <Navigation size={24} fill="currentColor" />
          </button>
        </div>
        
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Animated Rider Icon Mock */}
          <motion.div
            animate={{ x: [0, 50, 20, 0], y: [0, -30, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-[#E53935] drop-shadow-xl"
          >
            <div className="w-4 h-4 bg-[#E53935] rounded-full"></div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ y: "20%" }} 
        animate={{ y: 0 }} 
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="bg-white rounded-t-[40px] shadow-[0_-20px_60px_rgba(0,0,0,0.2)] relative z-10 px-6 pt-6 pb-8 border-t border-gray-100"
      >
        <div className="w-14 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 hover:bg-gray-300 cursor-pointer transition-colors"></div>
        
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-1 flex items-center gap-2">
              Pickup <span className="text-[#E53935]">1.2km</span>
            </h2>
            <p className="text-gray-500 font-bold uppercase tracking-wider text-xs">Est. 4 mins</p>
          </div>
          <div className="bg-orange-50 text-orange-500 px-4 py-2 rounded-xl text-sm font-bold shadow-inner border border-orange-100">
            Order #84920
          </div>
        </div>

        {/* Customer Info Card */}
        <div className="bg-gray-50 rounded-[28px] p-5 flex items-center space-x-4 mb-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E53935]"></div>
          <div className="relative pl-1.5">
            <div className="w-14 h-14 bg-gray-200 rounded-[18px] flex items-center justify-center text-gray-400 font-black text-xl shadow-sm border border-gray-300">
              S
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-lg">Shivaji Nagar Store</h3>
            <p className="text-xs text-gray-500 font-medium flex items-center gap-1 mt-0.5">
              <Phone size={12} className="text-gray-400" /> +91 98765 43210
            </p>
          </div>

          <button className="w-12 h-12 bg-white text-[#E53935] rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors border border-gray-100">
            <Phone size={20} fill="currentColor" />
          </button>
        </div>

        <button 
          onClick={() => navigate("/rider/dashboard")}
          className="w-full py-5 bg-[#E53935] text-white font-black text-lg rounded-[24px] shadow-[0_10px_30px_rgba(229,57,53,0.3)] hover:bg-red-700 hover:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <CheckCircle size={24} /> Confirm Pickup
        </button>
      </motion.div>
    </div>
  );
}
