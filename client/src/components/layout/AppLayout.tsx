import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const AppLayout = () => (
  <div className="flex min-h-screen bg-surface-950">
    <Sidebar />
    <main className="flex-1 lg:ml-0 overflow-auto">
      <div className="max-w-6xl mx-auto p-6 lg:p-8">
        <Outlet />
      </div>
    </main>
  </div>
);
