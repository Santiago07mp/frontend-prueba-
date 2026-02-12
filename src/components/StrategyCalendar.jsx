import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { cn } from '@/lib/utils';

export function StrategyCalendar({ events }) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl shadow-sm border border-border h-full">
      <h3 className="text-lg font-semibold mb-4">Calendario de Estrategias AI</h3>
      <div className="calendar-wrapper">
        <FullCalendar
            plugins={[ dayGridPlugin, interactionPlugin ]}
            initialView="dayGridMonth"
            events={events} // Array of { title, start, end, backgroundColor }
            headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,dayGridWeek'
            }}
            height="auto"
            eventContent={(eventInfo) => (
                <div className="p-1 px-2 overflow-hidden text-xs rounded-md w-full">
                    <div className="font-bold truncate">{eventInfo.event.title}</div>
                    {eventInfo.event.extendedProps.details && (
                        <div className="text-[10px] opacity-90 truncate">
                            {eventInfo.event.extendedProps.details}
                        </div>
                    )}
                </div>
            )}
        />
      </div>
      <style>{`
        .fc {
            --fc-border-color: hsl(var(--border));
            --fc-button-bg-color: hsl(var(--primary));
            --fc-button-border-color: hsl(var(--primary));
            --fc-button-hover-bg-color: hsl(var(--primary)/0.9);
            --fc-today-bg-color: hsl(var(--muted)/0.3);
            font-family: inherit;
        }
        .fc-toolbar-title {
            font-size: 1.25rem !important;
            font-weight: 600;
        }
        .fc-col-header-cell-cushion {
            color: hsl(var(--muted-foreground));
            font-weight: 500;
            padding: 8px 0 !important;
        }
        .fc-daygrid-day-number {
            color: hsl(var(--foreground));
        }
      `}</style>
    </div>
  );
}
