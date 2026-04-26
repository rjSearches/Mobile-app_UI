import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Button } from "../../ui/Button";

export function BusinessOnboarding() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white relative pb-8">
      <div className="flex-1 relative">
        <div className="absolute top-0 inset-x-0 h-2/3 bg-gray-100 rounded-b-[60px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1717614990986-d6d82c801d72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaXR5JTIwc3RyZWV0JTIwc2Nvb3RlcnxlbnwxfHx8fDE3NzU2NzI1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="City Delivery"
            className="w-full h-full object-cover opacity-90 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#E53935]/80"></div>
        </div>
      </div>
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        className="px-6 relative z-10 pt-10"
      >
        <div className="flex space-x-2 mb-6 justify-center">
          <div className="w-8 h-2 bg-[#E53935] rounded-full"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
          Grow your <br />
          <span className="text-[#E53935]">local business</span>
        </h1>
        <p className="text-gray-500 mb-10 leading-relaxed text-[15px]">
          Deliver your products across the city within minutes. Reliable, affordable, and fully trackable.
        </p>
        
        <Button fullWidth onClick={() => navigate("/business/login")}>
          Get Started
        </Button>
      </motion.div>
    </div>
  );
}
