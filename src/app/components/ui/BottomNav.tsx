import { NavLink } from "react-router";
import { Home, Package, Search, User, Navigation, IndianRupee } from "lucide-react";

export function BottomNav({ role = "business" }: { role?: "business" | "rider" }) {
  const businessLinks = [
    { name: "Home", to: "/business/dashboard", icon: <Home /> },
    { name: "Book", to: "/business/book", icon: <Package /> },
    { name: "History", to: "/business/history", icon: <Search /> },
    { name: "Profile", to: "/business/profile", icon: <User /> },
  ];

  const riderLinks = [
    { name: "Deliveries", to: "/rider/dashboard", icon: <Package /> },
    { name: "Active", to: "/rider/active", icon: <Navigation /> },
    { name: "Earnings", to: "/rider/earnings", icon: <IndianRupee /> },
    { name: "Profile", to: "/rider/profile", icon: <User /> },
  ];

  const links = role === "business" ? businessLinks : riderLinks;

  return (
    <div className="h-20 bg-white border-t border-gray-100 flex justify-around items-center px-6 pb-4 pt-2 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-40 shrink-0">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${
              isActive ? "text-[#E53935]" : "text-gray-400 hover:text-gray-600"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform duration-200`}>
                {link.icon}
              </div>
              <span className="text-[10px] font-medium">{link.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}