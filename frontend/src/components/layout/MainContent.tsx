import React from "react";
import SiteSection from "../common/SiteSection";
import Sidebar from "./Sidebar";

function MainContent({children}:{children:React.ReactNode}) {
  return (

      <SiteSection>
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-8">{children}</div>
            <Sidebar/>
        </div>
      </SiteSection>

  );
}

export default MainContent;
