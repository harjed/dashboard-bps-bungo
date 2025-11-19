
import React, { useState } from 'react';
import { StatisticsProvider } from './context/StatisticsContext';
import { DashboardPage } from './pages/Dashboard';
import { AdminPage } from './pages/Admin';
import { Header } from './components/Header';

function App() {
  const [currentView, setView] = useState<'dashboard' | 'admin'>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handlePinSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (pin === '1509') {
          setIsAuthenticated(true);
          setError('');
      } else {
          setError('PIN salah. Silakan coba lagi.');
          setPin('');
      }
  };

  const handleViewChange = (view: 'dashboard' | 'admin') => {
      setView(view);
      // Reset auth when leaving admin page if desired, currently persisting for session
      // if (view === 'dashboard') setIsAuthenticated(false); 
  };

  const renderContent = () => {
      if (currentView === 'dashboard') {
          return <DashboardPage />;
      }

      if (currentView === 'admin' && !isAuthenticated) {
          return (
              <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-xl shadow-lg border border-gray-100 text-center">
                  <div className="mb-6">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-bps-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-800">Akses Admin</h2>
                      <p className="text-gray-500 mt-2">Masukkan PIN untuk mengelola data.</p>
                  </div>
                  <form onSubmit={handlePinSubmit} className="space-y-4">
                      <input
                          type="password"
                          value={pin}
                          onChange={(e) => setPin(e.target.value)}
                          placeholder="Masukkan 4 digit PIN"
                          maxLength={4}
                          className="w-full px-4 py-3 text-center text-2xl tracking-widest border border-gray-300 rounded-lg focus:ring-2 focus:ring-bps-orange focus:border-transparent outline-none"
                          autoFocus
                      />
                      {error && <p className="text-red-500 text-sm">{error}</p>}
                      <button
                          type="submit"
                          className="w-full py-3 bg-bps-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors shadow-md"
                      >
                          Masuk
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setView('dashboard')}
                        className="text-sm text-gray-500 hover:text-bps-orange underline"
                      >
                          Kembali ke Dasbor
                      </button>
                  </form>
              </div>
          );
      }

      return <AdminPage />;
  };

  return (
    <StatisticsProvider>
        <div className="min-h-screen bg-bps-background font-sans">
            <Header currentView={currentView} setView={handleViewChange} />
            <main className="p-4 sm:p-6 lg:p-8">
                {renderContent()}
            </main>
        </div>
    </StatisticsProvider>
  );
}

export default App;
