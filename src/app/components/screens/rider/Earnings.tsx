import { motion } from "motion/react";
import { IndianRupee, TrendingUp, Calendar, ChevronRight, BarChart3 } from "lucide-react";
import { BottomNav } from "../../ui/BottomNav";

export function RiderEarnings() {
  const transactions = [
    { id: 1, type: "Delivery #84920", amount: "₹120", time: "Today, 2:30 PM", status: "Completed" },
    { id: 2, type: "Delivery #84919", amount: "₹85", time: "Today, 11:15 AM", status: "Completed" },
    { id: 3, type: "Delivery #84882", amount: "₹150", time: "Yesterday, 4:00 PM", status: "Completed" },
    { id: 4, type: "Bonus: 5 Deliveries", amount: "₹100", time: "Yesterday, 8:00 PM", status: "Added" },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="bg-gray-900 pt-12 pb-16 px-6 text-white relative">
        <h1 className="text-2xl font-bold mb-6">Earnings</h1>
        
        <div className="bg-gray-800 rounded-[24px] p-6 border border-gray-700 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
          
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <p className="text-gray-400 font-medium mb-1 text-sm">This Week</p>
              <h2 className="text-4xl font-black flex items-center">
                <IndianRupee size={28} className="text-gray-400 mr-1" /> 2,450
              </h2>
            </div>
            <div className="bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-green-500/20 flex items-center gap-1">
              <TrendingUp size={12} /> +12%
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-700 pt-4 relative z-10">
            <div>
              <p className="text-gray-400 text-xs font-medium mb-0.5">Trips</p>
              <p className="font-bold text-lg">24</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs font-medium mb-0.5">Online Time</p>
              <p className="font-bold text-lg">18h 30m</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <div className="px-6 -mt-6 relative z-20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-lg">Recent Transactions</h3>
            <button className="text-[#E53935] text-sm font-bold flex items-center hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden">
            {transactions.map((tx, index) => (
              <motion.div 
                key={tx.id}
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: index * 0.1 }}
                className={`p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer ${
                  index !== transactions.length - 1 ? 'border-b border-gray-50' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 border border-green-100">
                    <IndianRupee size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{tx.type}</p>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">{tx.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-green-600">{tx.amount}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{tx.status}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav role="rider" />
    </div>
  );
}