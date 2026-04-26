import { motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, MapPin, Box, Briefcase, Info, Navigation, Package, Search } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";

export function BusinessBookDelivery() {
  const navigate = useNavigate();
  const [activePackage, setActivePackage] = useState("box");

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      <div className="bg-white z-10 px-6 py-4 flex items-center shadow-[0_4px_20px_rgba(0,0,0,0.02)] border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-2.5 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-100 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold ml-4">Book Delivery</h1>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-28">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="px-6 pt-6">
          {/* Location Section */}
          <div className="bg-gray-50 rounded-[24px] p-5 mb-8 border border-gray-100 relative shadow-sm">
            <div className="absolute left-9 top-10 bottom-10 w-0.5 bg-gray-200"></div>

            <div className="flex items-start mb-6 relative z-10">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1 mr-4 ring-4 ring-gray-50">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Pickup</p>
                <div className="font-semibold text-gray-900 text-[15px] bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <span className="truncate">Shivaji Nagar Store</span>
                  <button className="text-[#E53935] text-sm font-semibold hover:underline">Edit</button>
                </div>
              </div>
            </div>

            <div className="flex items-start relative z-10">
              <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-1 mr-4 ring-4 ring-gray-50">
                <MapPin size={12} className="text-[#E53935]" fill="currentColor" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Drop Off</p>
                <div className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 text-gray-400 focus-within:ring-2 focus-within:ring-[#E53935]/20 focus-within:border-[#E53935]/50 transition-all">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Enter drop location"
                    className="bg-transparent border-none outline-none w-full text-gray-900 placeholder:text-gray-400 font-medium text-[15px]"
                    defaultValue="Koramangala 4th Block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Package Details */}
          <h3 className="font-bold text-lg mb-4 text-gray-900 flex items-center">
            <Package className="mr-2 text-[#E53935]" size={20} /> Package Details
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { id: "docs", icon: <Briefcase />, label: "Documents", desc: "Up to 2kg" },
              { id: "box", icon: <Box />, label: "Small Box", desc: "Up to 5kg" },
              { id: "bag", icon: <Navigation />, label: "Large Bag", desc: "Up to 10kg" },
              { id: "other", icon: <Info />, label: "Other", desc: "Custom size" }
            ].map(item => {
              const active = activePackage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePackage(item.id)}
                  className={`p-4 rounded-[20px] border-2 text-left transition-all ${active
                    ? "border-[#E53935] bg-red-50 text-[#E53935] shadow-sm"
                    : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"
                    }`}
                >
                  <div className="mb-3">{item.icon}</div>
                  <p className={`font-semibold text-[15px] mb-0.5 ${active ? 'text-red-900' : 'text-gray-900'}`}>{item.label}</p>
                  <p className={`text-xs ${active ? 'text-red-700/70' : 'text-gray-400'}`}>{item.desc}</p>
                </button>
              )
            })}
          </div>

        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 p-6 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-20">
        <Button fullWidth onClick={() => navigate("/business/estimate")}>
          Review & Get Estimate
        </Button>
      </div>
    </div>
  );
}