import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Chatbot from '../components/Chatbot.jsx';
import { Toaster } from 'react-hot-toast';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
        <Outlet />
      </main>
      <Chatbot />
      <Toaster
        position="bottom-left"
        toastOptions={{
          className: '',
          style: {
            background: 'rgba(15,15,30,0.95)',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            backdropFilter: 'blur(12px)',
            fontSize: '13px',
          },
        }}
      />
    </div>
  );
}
