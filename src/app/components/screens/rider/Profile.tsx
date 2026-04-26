import { motion } from "motion/react";
import { ArrowLeft, Settings, HelpCircle, LogOut, ChevronRight, User, ShieldCheck, Bike, FileText } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../../ui/BottomNav";

export function RiderProfile() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <User size={20} />, label: "Personal Info" },
    { icon: <Bike size={20} />, label: "Vehicle Details" },
    { icon: <FileText size={20} />, label: "Documents & KYC" },
    { icon: <Settings size={20} />, label: "App Settings" },
    { icon: <HelpCircle size={20} />, label: "Support & Help" },
    { icon: <LogOut size={20} />, label: "Logout", isDestructive: true },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="bg-gray-900 pt-12 pb-16 px-6 rounded-b-[40px] text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gray-800 rounded-full blur-3xl translate-x-10 -translate-y-10"></div>
        
        <div className="flex justify-between items-center mb-8 relative z-10">
          <button onClick={() => navigate(-1)} className="p-2.5 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors border border-white/20 shadow-sm">
            <ArrowLeft size={20} />
          </button>
          <div className="bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-green-500/20 flex items-center gap-1">
            <ShieldCheck size={14} /> Verified Partner
          </div>
        </div>
        
        <div className="flex items-center space-x-5 relative z-10">
          <div className="w-20 h-20 bg-gray-800 rounded-[24px] p-1 shadow-inner border border-gray-700">
            <img 
              src="https://images.unsplash.com/photo-1728138280314-e351910597f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY29vdGVyJTIwcmlkZXIlMjBoZWxtZXR8ZW58MXx8fHwxNzc1NjcyNTU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              className="w-full h-full object-cover rounded-[20px]"
              alt="Profile"
            />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white mb-1">Ramesh Kumar</h1>
            <p className="text-gray-400 font-medium text-sm flex items-center gap-1.5">
              Honda Activa • KA 01 AB 1234
            </p>
            <div className="flex items-center gap-1 mt-2 text-yellow-400 text-xs font-bold">
              ★ 4.9 <span className="text-gray-500 font-medium">(120+ ratings)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <div className="px-6 -mt-8 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
            className="bg-white rounded-[24px] p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex justify-between items-center mb-6"
          >
            <div>
              <p className="text-gray-500 font-semibold text-sm mb-1 uppercase tracking-wider">Total Deliveries</p>
              <p className="text-3xl font-black text-gray-900">452</p>
            </div>
            <div className="w-12 h-12 bg-gray-50 text-[#E53935] rounded-2xl flex items-center justify-center font-bold shadow-sm border border-gray-100">
              <Bike size={24} />
            </div>
          </motion.div>

          <div className="space-y-3">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={item.isDestructive ? () => navigate("/") : undefined}
                className={`w-full bg-white rounded-[20px] p-4 flex items-center justify-between border shadow-sm transition-all
                  ${item.isDestructive ? 'border-red-100 hover:bg-red-50 text-[#E53935]' : 'border-gray-100 hover:border-gray-200 text-gray-800'}
                `}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-[14px] flex items-center justify-center
                    ${item.isDestructive ? 'bg-red-50 text-[#E53935]' : 'bg-gray-50 text-gray-500'}
                  `}>
                    {item.icon}
                  </div>
                  <span className="font-semibold">{item.label}</span>
                </div>
                {!item.isDestructive && <ChevronRight size={20} className="text-gray-400" />}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav role="rider" />
    </div>
  );
}