import { motion } from "motion/react";
import { ArrowLeft, Phone, ShieldCheck, MapPin, Bike } from "lucide-react";
import { useNavigate } from "react-router";
import { MapPlaceholder } from "../../ui/MapPlaceholder";

export function BusinessLiveTracking() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-20">
        <button onClick={() => navigate("/business/dashboard")} className="p-3 bg-white/90 backdrop-blur-md text-gray-800 rounded-full hover:bg-white transition-colors shadow-lg">
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="flex-1 relative">
        <MapPlaceholder height="h-full rounded-none" />
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Animated Rider Icon Mock */}
          <motion.div
            animate={{ x: [0, 50, 20, 0], y: [0, -30, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-[#E53935] drop-shadow-lg"
          >
            <Bike size={24} className="text-[#E53935]" />
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ y: "20%" }} 
        animate={{ y: 0 }} 
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="bg-white rounded-t-[40px] shadow-[0_-15px_50px_rgba(0,0,0,0.15)] relative z-10 px-6 pt-6 pb-8"
      >
        <div className="w-14 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-1">Arriving in 12 min</h2>
            <p className="text-gray-500 font-medium">Order #SH-84920</p>
          </div>
          <div className="w-14 h-14 bg-red-50 rounded-[20px] flex items-center justify-center text-[#E53935] font-bold text-xl shadow-sm border border-red-100">
            12'
          </div>
        </div>

        {/* Rider Info Card */}
        <div className="bg-gray-50 rounded-[28px] p-5 flex items-center space-x-4 mb-6 border border-gray-100">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1728138280314-e351910597f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY29vdGVyJTIwcmlkZXIlMjBoZWxtZXR8ZW58MXx8fHwxNzc1NjcyNTU4fDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Rider"
              className="w-16 h-16 rounded-[20px] object-cover shadow-sm"
            />
            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border-2 border-white flex items-center gap-1">
              4.9 <span className="text-[8px]">★</span>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-lg">Ramesh Kumar</h3>
            <p className="text-sm text-gray-500 font-medium flex items-center gap-1">
              <ShieldCheck size={14} className="text-green-500" /> Verified Partner
            </p>
            <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-wider">KA 01 AB 1234</p>
          </div>

          <button className="w-12 h-12 bg-white text-[#E53935] rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors border border-gray-100">
            <Phone size={20} />
          </button>
        </div>

        {/* Status Timeline */}
        <div className="relative pl-6 space-y-6 before:absolute before:inset-y-2 before:left-[11px] before:w-0.5 before:bg-gray-200">
          <div className="relative z-10">
            <div className="absolute -left-6 top-1 w-5 h-5 bg-[#E53935] rounded-full border-4 border-white shadow-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <p className="font-bold text-gray-900 text-[15px]">Picked up</p>
            <p className="text-xs text-gray-500 font-medium">Shivaji Nagar Store • 10:45 AM</p>
          </div>
          <div className="relative z-10 opacity-40">
            <div className="absolute -left-6 top-1 w-5 h-5 bg-gray-300 rounded-full border-4 border-white shadow-sm"></div>
            <p className="font-bold text-gray-900 text-[15px]">Drop off</p>
            <p className="text-xs text-gray-500 font-medium">Koramangala 4th Block • Est. 11:00 AM</p>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
