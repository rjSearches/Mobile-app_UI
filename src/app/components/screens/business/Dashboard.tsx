import { motion } from "motion/react";
import { Search, MapPin, Box, Plus, Navigation } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../../ui/BottomNav";

export function BusinessDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <div className="bg-[#E53935] pt-12 pb-8 px-6 rounded-b-[40px] text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/30 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <p className="text-red-100 text-sm mb-1">Delivering from</p>
            <div className="flex items-center space-x-2 font-semibold text-lg bg-red-800/20 py-1.5 px-3 rounded-xl backdrop-blur-sm w-fit">
              <MapPin size={18} className="text-white" />
              <span>Shivaji Nagar Store</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-white rounded-2xl p-1 shadow-inner">
            <img 
              src="https://images.unsplash.com/photo-1601665778378-98563fb0edd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMHNtaWxlfGVufDF8fHx8MTc3NTY3MjU1OHww&ixlib=rb-4.1.0&q=80&w=1080"
              className="w-full h-full object-cover rounded-[14px]"
              alt="Profile"
            />
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        {/* Main Actions */}
        <div className="px-6 -mt-6 relative z-20">
          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/business/book")}
            className="w-full bg-white rounded-[24px] p-6 shadow-xl shadow-red-900/10 flex items-center justify-between border border-red-50 hover:border-red-100 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-red-50 rounded-[20px] flex items-center justify-center text-[#E53935]">
                <Box size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Send Package</h2>
                <p className="text-sm text-gray-500 font-medium">Anywhere in the city</p>
              </div>
            </div>
            <div className="w-10 h-10 bg-[#E53935] text-white rounded-full flex items-center justify-center shadow-md">
              <Plus size={24} />
            </div>
          </motion.button>
        </div>

        {/* Active Orders Section */}
        <div className="mt-8 px-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-900">Active Deliveries</h3>
            <button className="text-[#E53935] text-sm font-semibold hover:underline">View All</button>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 mb-4"
          >
            <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
                  <Navigation size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">#SH-84920</p>
                  <p className="text-xs text-orange-500 font-medium mt-0.5">On the way • 12 mins left</p>
                </div>
              </div>
              <span className="text-lg font-bold text-gray-900">₹85</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-medium">Drop off</p>
                <p className="text-sm text-gray-800 font-semibold truncate max-w-[150px]">Koramangala 4th Block</p>
              </div>
              <button 
                onClick={() => navigate("/business/tracking")}
                className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md hover:bg-gray-800 transition-colors"
              >
                Track
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <BottomNav role="business" />
    </div>
  );
}