import { motion } from "motion/react";
import { ArrowLeft, Phone } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";
import { Input } from "../../ui/Input";

export function BusinessLogin() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white px-6 pt-12 pb-8">
      <button onClick={() => navigate(-1)} className="p-3 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-100 transition-colors self-start mb-8 shadow-sm">
        <ArrowLeft size={20} />
      </button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-8 text-sm">Enter your phone number to proceed.</p>

        <div className="flex space-x-3 mb-6">
          <div className="w-24 border border-gray-200 rounded-2xl bg-gray-50 flex items-center justify-center font-medium text-gray-700">
            +91
          </div>
          <Input 
            type="tel" 
            placeholder="10-digit mobile number" 
            icon={<Phone size={18} />} 
            maxLength={10} 
            className="flex-1"
          />
        </div>

        <Button fullWidth onClick={() => navigate("/business/otp")}>
          Continue
        </Button>
      </motion.div>

      <p className="mt-auto text-center text-xs text-gray-400">
        By continuing, you agree to our Terms & Privacy Policy
      </p>
    </div>
  );
}
