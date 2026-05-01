import AppRouter from '@/router/AppRouter';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0e1a] relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#00f0ff]/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#aa3bff]/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#ffb800]/10 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      {/* Demo Card con Glassmorphism */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-8">
        <div className="glass-card p-8 max-w-2xl w-full space-y-6">
          <h1 className="text-5xl font-heading font-bold text-white text-center mb-4">
            Nova Salud
          </h1>
          
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-[#00f0ff] to-[#aa3bff] rounded-full"></div>
          
          <p className="text-xl text-white/80 text-center font-sans">
            Sistema de Gestión para Botica / Farmacia
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/20 flex items-center justify-center mb-4 group-hover:neon-glow-cyan transition-all">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="text-lg font-heading font-semibold text-white mb-2">Inventario</h3>
              <p className="text-sm text-white/60">Gestión completa de productos</p>
            </div>

            <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[#ffb800]/20 flex items-center justify-center mb-4 group-hover:neon-glow-amber transition-all">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-lg font-heading font-semibold text-white mb-2">Ventas</h3>
              <p className="text-sm text-white/60">Sistema de punto de venta</p>
            </div>

            <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center mb-4 group-hover:shadow-[0_0_10px_rgba(0,255,136,0.5)] transition-all">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-lg font-heading font-semibold text-white mb-2">Clientes</h3>
              <p className="text-sm text-white/60">Fidelización y puntos</p>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button className="flex-1 bg-gradient-to-r from-[#00f0ff] to-[#aa3bff] text-white font-semibold py-3 px-6 rounded-xl hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300">
              Iniciar Sesión
            </button>
            <button className="flex-1 glass-card text-white font-semibold py-3 px-6 rounded-xl hover:bg-white/15 transition-all duration-300">
              Documentación
            </button>
          </div>

          <div className="mt-6 p-4 glass-card">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse"></div>
              <p className="text-sm text-white/70 font-mono">
                Tailwind CSS funcionando correctamente ✓
              </p>
            </div>
          </div>
        </div>
      </div>

      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          },
        }}
      />
    </div>
  );
}

export default App;
