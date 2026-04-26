import { createBrowserRouter } from "react-router";
import { MobileFrame } from "./components/MobileFrame";
import { Landing } from "./components/screens/Landing";

// Business Screens
import { BusinessOnboarding } from "./components/screens/business/Onboarding";
import { BusinessLogin } from "./components/screens/business/Login";
import { BusinessOTP } from "./components/screens/business/OTP";
import { BusinessDashboard } from "./components/screens/business/Dashboard";
import { BusinessBookDelivery } from "./components/screens/business/BookDelivery";
import { BusinessCostEstimate } from "./components/screens/business/CostEstimate";
import { BusinessFindingRider } from "./components/screens/business/FindingRider";
import { BusinessLiveTracking } from "./components/screens/business/LiveTracking";
import { BusinessOrderHistory } from "./components/screens/business/OrderHistory";
import { BusinessProfile } from "./components/screens/business/Profile";

// Rider Screens
import { RiderLogin } from "./components/screens/rider/Login";
import { RiderDashboard } from "./components/screens/rider/Dashboard";
import { RiderActive } from "./components/screens/rider/Active";
import { RiderEarnings } from "./components/screens/rider/Earnings";
import { RiderProfile } from "./components/screens/rider/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileFrame,
    children: [
      { index: true, Component: Landing },
      
      // Business Flow
      { path: "business/onboarding", Component: BusinessOnboarding },
      { path: "business/login", Component: BusinessLogin },
      { path: "business/otp", Component: BusinessOTP },
      { path: "business/dashboard", Component: BusinessDashboard },
      { path: "business/book", Component: BusinessBookDelivery },
      { path: "business/estimate", Component: BusinessCostEstimate },
      { path: "business/finding-rider", Component: BusinessFindingRider },
      { path: "business/tracking", Component: BusinessLiveTracking },
      { path: "business/history", Component: BusinessOrderHistory },
      { path: "business/profile", Component: BusinessProfile },

      // Rider Flow
      { path: "rider/login", Component: RiderLogin },
      { path: "rider/dashboard", Component: RiderDashboard },
      { path: "rider/active", Component: RiderActive },
      { path: "rider/earnings", Component: RiderEarnings },
      { path: "rider/profile", Component: RiderProfile },
    ],
  },
]);
