export interface DashboardStat {
  id: number;
  type: 'users' | 'orders' | 'sales' | 'pending' | 'other';
  name: string;
  numbers: number;
  procent: number;
  lastUpdate: Date;
}
