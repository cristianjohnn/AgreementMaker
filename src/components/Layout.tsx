// ============================================================
// AgreementMaker – Layout Component
// ============================================================

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import NotificationToast from './NotificationToast';

export default function Layout() {
  return (
    <div className="app-layout" id="app-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
      <NotificationToast />
    </div>
  );
}
