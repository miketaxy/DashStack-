import { DashboardStat } from '@/app/models/dashboardStat.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:2000/api';

  getDashboardStats$ = (): Observable<DashboardStat[]> => {
    return this.http.get<DashboardStat[]>(`${this.url}/dashboard-stat`);
  };
}
