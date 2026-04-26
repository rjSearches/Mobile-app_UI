import { motion } from "motion/react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Bike } from "lucide-react";

export function BusinessFindingRider() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/business/tracking");
    }, 3000); // Simulate finding rider after 3s

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col h-full bg-[#E53935] items-center justify-center relative overflow-hidden">
      {/* Background Pulse Rings */}
      <motion.div
        animate={{ scale: [1, 2, 3], opacity: [0.3, 0.1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-48 h-48 bg-white/20 rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 2, 3], opacity: [0.3, 0.1, 0] }}
        transition={{ duration: 2, delay: 0.6, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-48 h-48 bg-white/20 rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 2, 3], opacity: [0.3, 0.1, 0] }}
        transition={{ duration: 2, delay: 1.2, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-48 h-48 bg-white/20 rounded-full"
      />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-red-900/40"
        >
          <Bike size={48} className="text-[#E53935]" strokeWidth={2.5} />
        </motion.div>
        
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide">Finding a Rider</h2>
        <p className="text-red-100/80 font-medium">Matching you with nearby delivery partners...</p>
      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-12 inset-x-12 h-1.5 bg-red-900/30 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, ease: "linear" }}
          className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      </div>
    </div>
  );
}
