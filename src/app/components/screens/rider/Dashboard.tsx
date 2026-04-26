import { motion } from "motion/react";
import { User, MapPin, IndianRupee, Navigation, Clock, ShieldCheck, Filter } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../../ui/BottomNav";

export function RiderDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <div className="bg-gray-900 pt-12 pb-6 px-6 rounded-b-[32px] text-white shadow-lg z-20">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-800 rounded-[16px] p-0.5 shadow-inner border border-gray-700">
              <img 
                src="https://images.unsplash.com/photo-1728138280314-e351910597f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY29vdGVyJTIwcmlkZXIlMjBoZWxtZXR8ZW58MXx8fHwxNzc1NjcyNTU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                className="w-full h-full object-cover rounded-[14px]"
                alt="Profile"
              />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-0.5 flex items-center gap-1">
                Online <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </p>
              <h2 className="font-bold text-lg">Hi, Ramesh</h2>
            </div>
          </div>
          <div className="bg-gray-800 px-4 py-2 rounded-xl border border-gray-700">
            <p className="text-xs text-gray-400 font-medium">Today</p>
            <p className="font-black text-[#E53935] flex items-center text-lg">₹450</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <div className="px-6 pt-6 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-900">New Requests</h3>
            <button className="text-gray-500 bg-gray-200 p-2 rounded-full hover:bg-gray-300 transition-colors">
              <Filter size={16} />
            </button>
          </div>

          {/* Incoming Request Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white rounded-[24px] p-1 shadow-xl shadow-gray-200/50 border border-gray-100 mb-6 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-[#E53935] animate-pulse"></div>
            
            <div className="p-5 pb-4 border-b border-gray-50">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2 bg-red-50 text-[#E53935] px-3 py-1.5 rounded-xl text-sm font-bold border border-red-100 shadow-sm">
                  <IndianRupee size={16} /> 120
                </div>
                <div className="flex items-center space-x-1 text-gray-500 text-sm font-semibold bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                  <Clock size={16} className="text-gray-400" />
                  <span>8.5 km</span>
                </div>
              </div>

              <div className="relative pl-6 space-y-4 before:absolute before:inset-y-1.5 before:left-[11px] before:w-0.5 before:bg-gray-200">
                <div className="relative z-10">
                  <div className="absolute -left-6 top-1 w-5 h-5 bg-[#E53935] rounded-full border-[4px] border-white shadow-sm flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Pickup • 1.2 km</p>
                  <p className="font-semibold text-gray-900 text-[15px]">Shivaji Nagar Store</p>
                </div>
                <div className="relative z-10">
                  <div className="absolute -left-6 top-1 w-5 h-5 bg-gray-800 rounded-full border-[4px] border-white shadow-sm flex items-center justify-center"></div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Dropoff</p>
                  <p className="font-semibold text-gray-900 text-[15px]">Koramangala 4th Block</p>
                </div>
              </div>
            </div>
            
            <div className="p-3 flex gap-3">
              <button className="flex-1 py-3.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                Reject
              </button>
              <button 
                onClick={() => navigate("/rider/active")}
                className="flex-1 py-3.5 bg-[#E53935] text-white font-bold rounded-xl shadow-[0_4px_15px_rgba(229,57,53,0.3)] hover:bg-red-700 transition-colors"
              >
                Accept
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <BottomNav role="rider" />
    </div>
  );
}