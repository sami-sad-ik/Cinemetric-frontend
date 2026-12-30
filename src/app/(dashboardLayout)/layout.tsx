import React from "react";

const RoolDashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* dashboard sidebar */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* dashboard navbar */}
        {/* dashboard content */}
        <main className="flex-1 overflow-y-auto bg-muted/10 p-4 md:p-3">
          <div className="h-full">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default RoolDashboardLayout;
