import {chartData} from './chart-data';

export function formatCurrency(amount: number, locale: string = 'sw-TZ') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'TZS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const dashboardStats = {
  totalLoans: 1256,
  approvedAmount: 568000000,
  repaymentRate: 92.5,
  activeCustomers: 842,
};

export const recentActivities = [
  { id: 1, name: 'Juma Hamisi', email: 'juma.h@example.com', amount: 2500000, status: 'Approved' },
  { id: 2, name: 'Asha Bakari', email: 'asha.b@example.com', amount: 1200000, status: 'Pending' },
  { id: 3, name: 'David Mwakalebela', email: 'david.m@example.com', amount: 5000000, status: 'Approved' },
  { id: 4, name: 'Fatuma Said', email: 'fatuma.s@example.com', amount: 750000, status: 'Approved' },
  { id: 5, name: 'Baraka John', email: 'baraka.j@example.com', amount: 3000000, status: 'Pending' },
];

export const loans = [
    { id: 'LN001', name: 'Juma Hamisi', amount: 2500000, interest: 12, term: '12 Months', status: 'Active', startDate: '2023-01-15', endDate: '2024-01-15' },
    { id: 'LN002', name: 'Asha Bakari', amount: 1200000, interest: 10, term: '6 Months', status: 'Pending', startDate: '2023-02-20', endDate: '2023-08-20' },
    { id: 'LN003', name: 'David Mwakalebela', amount: 5000000, interest: 15, term: '24 Months', status: 'Active', startDate: '2023-03-10', endDate: '2025-03-10' },
    { id: 'LN004', name: 'Fatuma Said', amount: 750000, interest: 12, term: '12 Months', status: 'Paid Off', startDate: '2022-04-01', endDate: '2023-04-01' },
    { id: 'LN005', name: 'Baraka John', amount: 3000000, interest: 10, term: '18 Months', status: 'Defaulted', startDate: '2022-05-18', endDate: '2023-11-18' },
    { id: 'LN006', name: 'Grace Mboya', amount: 10000000, interest: 8, term: '36 Months', status: 'Active', startDate: '2024-01-05', endDate: '2027-01-05' },
];

export {chartData};
