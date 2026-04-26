import { motion } from "motion/react";
import { ArrowLeft, Edit3, Settings, HelpCircle, LogOut, ChevronRight, User, MapPin } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../../ui/BottomNav";

export function BusinessProfile() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <MapPin size={20} />, label: "Saved Locations" },
    { icon: <Settings size={20} />, label: "Account Settings" },
    { icon: <HelpCircle size={20} />, label: "Support & FAQs" },
    { icon: <LogOut size={20} />, label: "Logout", isDestructive: true },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="bg-[#E53935] pt-12 pb-10 px-6 rounded-b-[32px] text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/30 rounded-full blur-3xl translate-x-10 -translate-y-10"></div>
        <div className="flex justify-between items-center mb-8 relative z-10">
          <button onClick={() => navigate(-1)} className="p-2.5 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors border border-white/20 shadow-sm">
            <ArrowLeft size={20} />
          </button>
          <button className="p-2.5 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors border border-white/20 shadow-sm">
            <Edit3 size={20} />
          </button>
        </div>

        <div className="flex items-center space-x-5 relative z-10">
          <div className="w-20 h-20 bg-white rounded-[24px] p-1 shadow-inner border border-red-100">
            <img
              src="https://images.unsplash.com/photo-1601665778378-98563fb0edd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMHNtaWxlfGVufDF8fHx8MTc3NTY3MjU1OHww&ixlib=rb-4.1.0&q=80&w=1080"
              className="w-full h-full object-cover rounded-[20px]"
              alt="Profile"
            />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white mb-1">Shivaji Nagar Store</h1>
            <p className="text-red-100 font-medium flex items-center gap-1.5 opacity-90">
              <User size={14} /> Owner: Rahul Sharma
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <div className="px-6 -mt-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[24px] p-6 shadow-xl shadow-red-900/10 border border-gray-50 flex justify-between items-center mb-6"
          >
            <div>
              <p className="text-gray-500 font-semibold text-sm mb-1 uppercase tracking-wider">Wallet Balance</p>
              <p className="text-3xl font-black text-gray-900">₹850.00</p>
            </div>
            <button className="bg-[#E53935] text-white px-5 py-2.5 rounded-xl font-bold shadow-md hover:bg-red-700 transition-colors">
              Top Up
            </button>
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

      <BottomNav role="business" />
    </div>
  );
}