import { motion } from "motion/react";
import { ArrowLeft, Phone, Bike } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";
import { Input } from "../../ui/Input";

export function RiderLogin() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#E53935] text-white">
      <div className="flex-1 px-6 pt-12 pb-8 flex flex-col">
        <button onClick={() => navigate("/")} className="p-3 bg-red-800/50 text-white rounded-full hover:bg-red-800 transition-colors self-start mb-12 shadow-sm">
          <ArrowLeft size={20} />
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col justify-center pb-20">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <Bike size={32} className="text-[#E53935]" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl font-black mb-2 leading-tight">Partner <br/> Login</h1>
          <p className="text-red-100 mb-8 font-medium">Earn money by delivering packages in your city.</p>

          <div className="bg-white p-6 rounded-[32px] shadow-2xl mt-4">
            <div className="flex space-x-3 mb-6">
              <div className="w-20 border border-gray-200 rounded-2xl bg-gray-50 flex items-center justify-center font-bold text-gray-700">
                +91
              </div>
              <Input 
                type="tel" 
                placeholder="Mobile number" 
                maxLength={10} 
                className="flex-1 !mb-0 font-semibold"
              />
            </div>
            <Button fullWidth onClick={() => navigate("/rider/dashboard")}>
              Get OTP
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
