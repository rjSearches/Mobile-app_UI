import { motion } from "motion/react";
import { ArrowLeft, MapPin, Box, Filter, Search } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../../ui/BottomNav";

export function BusinessOrderHistory() {
  const navigate = useNavigate();

  const orders = [
    { id: "SH-84919", status: "Delivered", time: "Today, 10:30 AM", amount: "₹120", to: "Indiranagar 100ft Road", type: "Small Box" },
    { id: "SH-84882", status: "Cancelled", time: "Yesterday, 4:15 PM", amount: "₹0", to: "HSR Layout Sector 2", type: "Documents" },
    { id: "SH-84755", status: "Delivered", time: "12 Oct, 2:00 PM", amount: "₹250", to: "Whitefield Main Rd", type: "Large Bag" },
    { id: "SH-84610", status: "Delivered", time: "10 Oct, 11:45 AM", amount: "₹85", to: "Jayanagar 4th T Block", type: "Other" },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="sticky top-0 bg-white z-10 px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border-b border-gray-100">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate("/business/dashboard")} className="p-2.5 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-100 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold ml-4">Order History</h1>
        </div>
        
        <div className="flex gap-3">
          <div className="flex-1 bg-gray-50 p-3 rounded-2xl border border-gray-100 flex items-center space-x-2 focus-within:ring-2 focus-within:ring-[#E53935]/20 focus-within:border-[#E53935]/50 transition-all">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search order ID or location" 
              className="bg-transparent border-none outline-none w-full text-sm font-medium placeholder:text-gray-400" 
            />
          </div>
          <button className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-gray-700 hover:bg-gray-100 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="px-6 pt-6 pb-6 flex-1 overflow-y-auto space-y-4 hide-scrollbar">
        {orders.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3 border-b border-gray-50 pb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-[14px] flex items-center justify-center shadow-sm border
                  ${order.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-100' : 
                    order.status === 'Cancelled' ? 'bg-red-50 text-red-600 border-red-100' : 
                    'bg-gray-50 text-gray-600 border-gray-100'}
                `}>
                  <Box size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-[15px]">{order.id}</p>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">{order.time}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-gray-900">{order.amount}</span>
                <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5
                  ${order.status === 'Delivered' ? 'text-green-500' : 'text-red-500'}
                `}>{order.status}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-800 truncate">{order.to}</p>
                <p className="text-xs text-gray-400 font-medium mt-0.5">Type: {order.type}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <BottomNav role="business" />
    </div>
  );
}