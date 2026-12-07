export interface DashboardStat {
  id?: 'users' | 'orders' | 'sales' | 'pending';
  name: string;
  numbers: number;
  procent: number;
  lastUpdate: Date;
}
