import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

export function Dashboard({ salesData, totalSales, targetSales, onSimulateDrop }) {
  const isBelowTarget = totalSales < targetSales;
  const progress = (totalSales / targetSales) * 100;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Ventas Totales</p>
              <h3 className="text-2xl font-bold mt-2">${totalSales.toLocaleString()}</h3>
            </div>
            <div className={cn("p-2 rounded-full", isBelowTarget ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600")}>
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            {isBelowTarget ? (
              <span className="text-red-500 flex items-center font-medium">
                <TrendingDown className="w-4 h-4 mr-1" />
                {(100 - progress).toFixed(1)}% bajo meta
              </span>
            ) : (
                <span className="text-green-500 flex items-center font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                Sobre la meta
              </span>
            )}
            <span className="text-muted-foreground ml-2">vs mes anterior</span>
          </div>
        </div>

        <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Meta Mensual</p>
              <h3 className="text-2xl font-bold mt-2">${targetSales.toLocaleString()}</h3>
            </div>
             <div className="p-2 rounded-full bg-blue-100 text-blue-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="w-full bg-secondary h-2 mt-4 rounded-full overflow-hidden">
            <div 
                className={cn("h-full rounded-full transition-all duration-500", isBelowTarget ? "bg-red-500" : "bg-green-500")}
                style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

         <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border flex flex-col justify-center items-center">
            <button 
                onClick={onSimulateDrop}
                className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
                <AlertCircle className="w-5 h-5" />
                Simular Baja en Ventas
            </button>
            <p className="text-xs text-muted-foreground mt-2 text-center">
                Fuerza una actualización de datos para activar la IA de descuentos.
            </p>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border">
        <h3 className="text-lg font-semibold mb-6">Histórico de Ventas</h3>
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                    cursor={{fill: 'hsl(var(--muted)/0.2)'}}
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
