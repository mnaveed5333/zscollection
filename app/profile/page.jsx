"use client";

import { useState } from "react";
import ProfileHeader from "@/components/profile/ProfileHeader";
import StatsGrid from "@/components/profile/StatsGrid";
import SidebarNav from "@/components/profile/SidebarNav";
import ProfileForm from "@/components/profile/ProfileForm";
import RecentOrders from "@/components/profile/RecentOrders";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");
  
  // Dummy data representing user context state
  const [user, setUser] = useState({
    firstName: "Ayesha",
    lastName: "Khan",
    email: "ayesha.khan@gmail.com",
    phone: "3001234567",
    gender: "Female",
    dob: "1994-03-15",
    street: "123 Fashion Street, Gulberg",
    city: "Lahore",
    province: "Punjab",
    postal: "54000",
    avatar: null,
    memberSince: "2024"
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-cream font-sans antialiased selection:bg-gold/10 selection:text-gold">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-24 py-8 space-y-8">
        
        {/* Top Profile Header Summary Card */}
        <ProfileHeader user={user} />

        {/* Aggregate Customer Stats Counters */}
        <StatsGrid />

        {/* Core Layout Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Navigation Sidebar Control Panel */}
          <div className="lg:col-span-1">
            <SidebarNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* Interactive Dynamic Form Panel Workspace */}
          <div className="lg:col-span-3">
            <ProfileForm user={user} onChange={handleFormChange} />
          </div>

        </div>

        {/* Historical Account Activity: Purchases Tracking Log */}
        <RecentOrders />

        {/* Footer Support Meta Block */}
        <p className="text-center text-[13px] text-mid-text pt-4">
          Need help? <a href="#" className="text-gold font-medium hover:underline">Contact our support team.</a>
        </p>

      </div>
    </div>
  );
}