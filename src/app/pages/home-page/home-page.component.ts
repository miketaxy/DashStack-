import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { DashboardStat } from '@/app/models/dashboardStat.model';
import { HomePageService } from '@/app/services/home-page.service';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { LoadingScreenComponent } from '@/app/shared/loading-screen/loading-screen.component';
import { DashboardCardComponent } from '@/app/components/dashboard/dashboard-card/dashboard-card.component';
import { SalesChartComponent } from '@/app/components/dashboard/sales-chart/sales-chart.component';
import { DealsDetailsComponent } from '@/app/components/dashboard/deals-details/deals-details.component';

@Component({
  selector: 'app-home-page',
  imports: [
    LoadingScreenComponent,
    DashboardCardComponent,
    SalesChartComponent,
    DealsDetailsComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  private readonly homeService = inject(HomePageService);

  protected readonly dashboardStats = toSignal(this.homeService.getDashboardStats$(), {
    requireSync: true,
  });
}
