import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNavBar";
import { Outlet,useLocation } from 'react-router-dom'
import { useEffect } from "react";

const AppLayout = () => {
  const {pathname} = useLocation();
  useEffect(()=>{
    window.scrollTo(0,0);
  },[pathname])
  return (
    <div className="min-h-screen md:min-w-[500px] bg-gray-100 flex flex-col md:p-3">
      <Navbar />
      <main className="max-w-[1600px] mx-auto flex-grow w-full">
        <Outlet />
      </main>
      {/* BottomNav for mobile view*/}
      <BottomNav />
    </div>
  );
};

export default AppLayout;
