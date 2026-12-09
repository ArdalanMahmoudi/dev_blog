import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminTopbar from "@/components/admin/admin-topbar";
import React from "react";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* sidebar */}
      <AdminSidebar />
      {/* main-content */}
      <div className="flex flex-col min-w-0 flex-1">
        <AdminTopbar />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export default layout;
