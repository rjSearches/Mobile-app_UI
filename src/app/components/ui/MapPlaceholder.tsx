import { MapPin } from "lucide-react";

interface MapPlaceholderProps {
  height?: string;
  className?: string;
}

export const MapPlaceholder = ({ height = "h-48", className = "" }: MapPlaceholderProps) => {
  return (
    <div 
      className={`relative w-full rounded-3xl overflow-hidden bg-gray-200 shadow-inner ${height} ${className}`}
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1771227241320-8fc5388259c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXAlMjBhcHAlMjBpbnRlcmZhY2UlMjBuYXZpZ2F0aW9ufGVufDF8fHx8MTc3NTY3MjU1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px]"></div>
      
      {/* Route Line Mock */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M20,80 Q40,40 80,20" fill="none" stroke="#E53935" strokeWidth="3" strokeDasharray="4 4" className="animate-[dash_1s_linear_infinite]" />
      </svg>
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -8;
          }
        }
      `}</style>

      {/* Pins Mock */}
      <div className="absolute top-[10%] right-[15%] text-[#E53935] drop-shadow-lg">
        <MapPin size={32} fill="white" className="stroke-[#E53935] stroke-2 animate-bounce" />
      </div>
      <div className="absolute bottom-[10%] left-[15%] text-gray-800 drop-shadow-lg">
        <MapPin size={32} fill="white" className="stroke-gray-800 stroke-2" />
      </div>
    </div>
  );
}
