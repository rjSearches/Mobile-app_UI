import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";
import { useState, useRef, useEffect } from "react";

export function BusinessOTP() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white px-6 pt-12 pb-8">
      <button onClick={() => navigate(-1)} className="p-3 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-100 transition-colors self-start mb-8 shadow-sm">
        <ArrowLeft size={20} />
      </button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Number</h1>
        <p className="text-gray-500 mb-8 text-sm">We've sent a 4-digit code to +91 98765 43210.</p>

        <div className="flex justify-between space-x-4 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-16 h-16 text-center text-2xl font-bold rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#E53935] focus:border-transparent transition-colors shadow-sm"
            />
          ))}
        </div>

        <Button fullWidth onClick={() => navigate("/business/dashboard")}>
          Verify & Login
        </Button>
      </motion.div>

      <div className="mt-8 text-center text-sm">
        <span className="text-gray-500">Didn't receive code? </span>
        <button className="text-[#E53935] font-semibold hover:underline">Resend OTP</button>
      </div>
    </div>
  );
}
