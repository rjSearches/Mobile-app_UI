import { Outlet, useNavigate, useLocation } from "react-router";
import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function MobileFrame() {
  const location = useLocation();
  const navigate = useNavigate();

  // Redirect to landing if at bare root (optional)
  // But we'll handle that in routes.tsx

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center font-['Inter',sans-serif] p-4 sm:p-8">
      <div 
        className="w-full max-w-[390px] h-[844px] max-h-screen sm:max-h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative border-[8px] border-neutral-900"
        style={{
          clipPath: "inset(0 round 32px)",
        }}
      >
        {/* Dynamic Island / Notch Simulation */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
          <div className="w-[120px] h-7 bg-black rounded-b-3xl"></div>
        </div>
        
        {/* Screen Content Wrapper */}
        <div className="w-full h-full relative overflow-hidden bg-gray-50">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="h-full w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Global CSS for scrollbar hiding in the app */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}