import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Calendar, Settings } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { StrategyCalendar } from './components/StrategyCalendar';
import { AgencyList } from './components/AgencyList';
import { AGENCIE_DATA, SALES_HISTORY_MOCK, analyzeSales, generateCalendarEvents } from './services/SalesLogic';
import { cn } from '@/lib/utils';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [agencies, setAgencies] = useState(AGENCIE_DATA);
  const [analyzedAgencies, setAnalyzedAgencies] = useState([]);
  const [events, setEvents] = useState([]);
  const [totalSales, setTotalSales] = useState(0);
  const [targetSales, setTargetSales] = useState(0);

  // Initial Analysis
  useEffect(() => {
    runAnalysis(agencies);
  }, []);

  const runAnalysis = (data) => {
    const analyzed = analyzeSales(data); // Run "AI" logic
    setAnalyzedAgencies(analyzed);
    
    // Calculate totals
    const currentTotal = data.reduce((acc, curr) => acc + curr.current, 0);
    const targetTotal = data.reduce((acc, curr) => acc + curr.target, 0);
    setTotalSales(currentTotal);
    setTargetSales(targetTotal);

    // Generate Auto-Events
    const newEvents = generateCalendarEvents(analyzed);
    setEvents(newEvents);
  };

  const handleSimulateDrop = () => {
    // Simulate a drop in sales by reducing current values by 60% for random agencies
    const newData = agencies.map(agency => ({
        ...agency,
        current: agency.current * (Math.random() > 0.5 ? 0.4 : 0.8) // Drastic drop
    }));
    setAgencies(newData);
    runAnalysis(newData);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Sidebar / Navigation */}
      <nav className="fixed top-0 left-0 h-full w-64 bg-card border-r border-border hidden md:flex flex-col p-4 shadow-sm z-50">
        <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">S</div>
            <span className="font-bold text-lg tracking-tight">SalesMaster AI</span>
        </div>

        <div className="space-y-1">
            <button 
                onClick={() => setActiveTab('dashboard')}
                className={cn("w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium", activeTab === 'dashboard' ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted")}
            >
                <LayoutDashboard className="w-5 h-5" />
                Dashboard
            </button>
            <button 
                 onClick={() => setActiveTab('calendar')}
                 className={cn("w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium", activeTab === 'calendar' ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted")}
            >
                <Calendar className="w-5 h-5" />
                Calendario Estrategias
            </button>
            <button 
                 onClick={() => setActiveTab('settings')}
                 className={cn("w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium", activeTab === 'settings' ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted")}
            >
                <Settings className="w-5 h-5" />
                Configuración
            </button>
        </div>

        <div className="mt-auto px-2">
            <div className="bg-secondary/50 p-3 rounded-lg border border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase mb-2">Estado del Sistema</p>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-medium">AI Monitor: Activo</span>
                </div>
            </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen p-8 transition-all duration-300">
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    {activeTab === 'dashboard' && 'Panel de Control'}
                    {activeTab === 'calendar' && 'Calendario de Descuentos'}
                    {activeTab === 'settings' && 'Configuración'}
                </h1>
                <p className="text-muted-foreground mt-1">
                    {activeTab === 'dashboard' && 'Monitoreo de ventas y alertas de rendimiento en tiempo real.'}
                    {activeTab === 'calendar' && 'Planificación automática de estrategias generadas por IA.'}
                </p>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium">Admin User</p>
                    <p className="text-xs text-muted-foreground">Gerente de Ventas</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                </div>
            </div>
        </header>

        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === 'dashboard' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Dashboard 
                            salesData={SALES_HISTORY_MOCK} 
                            totalSales={totalSales} 
                            targetSales={targetSales} 
                            onSimulateDrop={handleSimulateDrop}
                        />
                        <div className="block lg:hidden">
                            <AgencyList agencies={analyzedAgencies} />
                        </div>
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                         <div className="hidden lg:block">
                            <AgencyList agencies={analyzedAgencies} />
                        </div>
                        <div className="h-[400px]">
                            <StrategyCalendar events={events} />
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'calendar' && (
                <div className="bg-card rounded-xl border border-border p-6 h-[800px]">
                    <StrategyCalendar events={events} />
                </div>
            )}
        </div>
      </main>
    </div>
  )
}

export default App
