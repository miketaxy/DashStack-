import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { DashboardStat } from '@/app/models/dashboardStat.model';
import { HomePageService } from '@/app/services/home-page.service';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { LoadingScreenComponent } from '@/app/shared/loading-screen/loading-screen.component';

const statIcons = {
  users: 'Total User.png',
  orders: 'Total Order.png',
  sales: 'Total Sales.png',
  pending: 'Total Pending.png',
} as const satisfies Record<NonNullable<DashboardStat['id']>, string>;

@Component({
  selector: 'app-home-page',
  imports: [CurrencyPipe, DecimalPipe, LoadingScreenComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  private readonly homeService = inject(HomePageService);

  protected readonly dashboardStats = toSignal(this.homeService.getDashboardStats$(), {
    requireSync: true,
  });

  protected statIcon(stat: DashboardStat): string | undefined {
    return stat.id
      ? statIcons[stat.id]
      : Object.values(statIcons).find((file) => file === `${stat.name}.png`);
  }
}
