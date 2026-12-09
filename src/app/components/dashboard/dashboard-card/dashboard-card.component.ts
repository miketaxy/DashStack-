import { DashboardStat } from '@/app/models/dashboardStat.model';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

const statIcons: Record<NonNullable<DashboardStat['type']>, string> = {
  users: 'Total User.png',
  orders: 'Total Order.png',
  sales: 'Total Sales.png',
  pending: 'Total Pending.png',
  other: 'Total User.png',
};

@Component({
  selector: 'app-dashboard-card',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './dashboard-card.component.html',
  styleUrl: './dashboard-card.component.scss',
})
export class DashboardCardComponent {
  stat = input.required<DashboardStat>();

  protected statIcon(stat: DashboardStat): string | undefined {
    return stat.type
      ? statIcons[stat.type]
      : Object.values(statIcons).find((file) => file === `${stat.name}.png`);
  }
}
