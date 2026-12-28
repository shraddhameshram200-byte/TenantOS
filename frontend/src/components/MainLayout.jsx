
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="main-section">
        <Topbar />

        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
