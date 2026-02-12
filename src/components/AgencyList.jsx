import React from 'react';
import { MapPin, Target, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AgencyList({ agencies }) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border h-full">
      <h3 className="text-lg font-semibold mb-4">Estado de Agencias</h3>
      <div className="space-y-4">
        {agencies.map((agency) => (
            <div key={agency.id} className="p-4 rounded-lg bg-background border border-border flex items-center justify-between hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary rounded-lg text-secondary-foreground">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="font-medium text-sm">{agency.name}</h4>
                        <p className="text-xs text-muted-foreground">{agency.city}</p>
                    </div>
                </div>
                
                <div className="text-right">
                    <p className="text-sm font-bold">${agency.current.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Meta: ${agency.target.toLocaleString()}</p>
                </div>

                <div className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1",
                    agency.status === 'critical' && "bg-red-100 text-red-600",
                    agency.status === 'warning' && "bg-amber-100 text-amber-600",
                    agency.status === 'normal' && "bg-green-100 text-green-600"
                )}>
                    {agency.status === 'critical' && <AlertTriangle className="w-3 h-3" />}
                    {agency.status === 'warning' && <AlertTriangle className="w-3 h-3" />}
                    {agency.status === 'normal' && <CheckCircle className="w-3 h-3" />}
                    {agency.status === 'critical' ? 'Crítico' : agency.status === 'warning' ? 'Bajo' : 'Normal'}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
