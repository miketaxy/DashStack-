import { inject, Injectable } from '@angular/core';
import { DashboardStat } from '../models/dashboardStat.model';
import { useBackend } from '@/app-settings';
import { ApiService } from './global/api.service';
import { Observable, of } from 'rxjs';
import { generateState } from '../lib/generateState';
import { State } from '../models/state';

@Injectable({
  providedIn: 'root',
})
export class HomePageService {
  private readonly apiService = useBackend ? inject(ApiService) : null;
  //TODO: calculate days from update, when it week - in weeks
  private readonly infos: Observable<DashboardStat[]> = of([
    {
      id: 0,
      type: 'users',
      name: 'Total User',
      numbers: 40689,
      procent: 8.5,
      lastUpdate: new Date(Date.now() - 216000),
    },
    {
      id: 1,
      type: 'orders',
      name: 'Total Order',
      numbers: 10293,
      procent: 1.3,
      lastUpdate: new Date(Date.now() - 216000),
    },
    {
      id: 2,
      type: 'sales',
      name: 'Total Sales',
      numbers: 89000,
      procent: -4.3,
      lastUpdate: new Date(Date.now() - 216000),
    },
    {
      id: 3,
      type: 'pending',
      name: 'Total Pending',
      numbers: 2040,
      procent: 1.8,
      lastUpdate: new Date(Date.now() - 216000),
    },
  ]);

  getDashboardStats$(): Observable<State<DashboardStat[]>> {
    return generateState(this.apiService?.getDashboardStats$() ?? this.infos);
  }
}
