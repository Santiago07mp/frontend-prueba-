export const AGENCIE_DATA = [
  { id: 1, name: 'Agencia Centro', city: 'Bogotá', target: 50000, current: 45000 },
  { id: 2, name: 'Agencia Norte', city: 'Medellín', target: 45000, current: 28000 }, // Low sales
  { id: 3, name: 'Agencia Occidente', city: 'Cali', target: 40000, current: 39000 },
  { id: 4, name: 'Agencia Sur', city: 'Barranquilla', target: 35000, current: 15000 }, // Low sales
];

export const SALES_HISTORY_MOCK = [
    { name: 'Ene', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Abr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
    { name: 'Jul', sales: 3490 },
];

export const analyzeSales = (agencies) => {
  return agencies.map(agency => {
    const percentage = (agency.current / agency.target) * 100;
    let status = 'normal';
    let strategy = null;

    if (percentage < 50) {
      status = 'critical';
      strategy = {
        type: 'Descuento Agresivo',
        discount: 30,
        description: 'Ventas críticas (<50%). Se recomienda descuento del 30% en todo el inventario.',
        durationdays: 7
      };
    } else if (percentage < 80) {
      status = 'warning';
      strategy = {
        type: 'Descuento Moderado',
        discount: 15,
        description: 'Ventas bajas (<80%). Se sugiere descuento del 15% en productos seleccionados.',
        durationDays: 3
      };
    }

    return { ...agency, status, strategy };
  });
};

export const generateCalendarEvents = (analyzedAgencies) => {
  const events = [];
  const today = new Date();

  analyzedAgencies.forEach((agency, index) => {
    if (agency.strategy) {
      // Stagger stats slightly for demo purposes
      const startDate = new Date(today);
      startDate.setDate(today.getDate() + index + 1); // Start tomorrow + index
      
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + (agency.strategy.durationDays || 3));

      events.push({
        id: `evt-${agency.id}`,
        title: `${agency.name}: ${agency.strategy.type} (${agency.strategy.discount}%)`,
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0],
        backgroundColor: agency.status === 'critical' ? '#ef4444' : '#f59e0b',
        borderColor: agency.status === 'critical' ? '#b91c1c' : '#d97706',
        extendedProps: {
            details: agency.strategy.description,
            agencyName: agency.name
        }
      });
    }
  });

  return events;
};
