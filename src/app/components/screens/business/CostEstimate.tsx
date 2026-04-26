import { motion } from "motion/react";
import { ArrowLeft, CreditCard, IndianRupee, Clock, Navigation } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";
import { MapPlaceholder } from "../../ui/MapPlaceholder";

export function BusinessCostEstimate() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-20">
        <button onClick={() => navigate(-1)} className="p-3 bg-white/90 backdrop-blur-md text-gray-800 rounded-full hover:bg-white transition-colors shadow-lg">
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="flex-none h-2/5 relative">
        <MapPlaceholder height="h-full rounded-none" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </div>

      <motion.div 
        initial={{ y: "10%" }} 
        animate={{ y: 0 }} 
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="flex-1 bg-gray-50 -mt-6 rounded-t-[32px] relative z-10 px-6 pt-6 pb-32 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] overflow-y-auto hide-scrollbar"
      >
        <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6"></div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Details</h2>

        <div className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 mb-4">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#E53935]">
                <Clock size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Standard Delivery</p>
                <p className="text-sm text-gray-500 font-medium mt-0.5">Est. 45-60 mins</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-gray-900">₹120</span>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-4 flex justify-between text-sm font-medium">
            <span className="text-gray-500">Distance: 8.5 km</span>
            <span className="text-gray-500">Weight: ~5kg</span>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 mb-8">
          <h3 className="font-bold text-gray-900 mb-4">Payment Method</h3>
          <div className="flex items-center justify-between border-2 border-[#E53935] bg-red-50 p-4 rounded-[20px] transition-colors cursor-pointer">
            <div className="flex items-center space-x-3">
              <CreditCard className="text-[#E53935]" size={20} />
              <span className="font-semibold text-gray-900">Wallet Balance</span>
            </div>
            <span className="font-bold text-gray-900">₹850</span>
          </div>
        </div>

      </motion.div>

      <div className="absolute bottom-0 inset-x-0 p-6 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-30 flex gap-4">
        <Button 
          fullWidth 
          className="py-5 text-lg rounded-[20px]"
          onClick={() => navigate("/business/finding-rider")}
        >
          Confirm & Pay ₹120
        </Button>
      </div>
    </div>
  );
}