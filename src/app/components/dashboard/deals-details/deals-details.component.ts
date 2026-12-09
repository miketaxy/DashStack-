import { Deal } from '@/app/models/deal.model';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-deals-details',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './deals-details.component.html',
  styleUrl: './deals-details.component.scss',
})
export class DealsDetailsComponent {
  deals: Deal[] = [
    {
      id: 1,
      productName: 'Apple Watch',
      image: '/home-page/AppleWatch.png',
      location: '6096 Marjolaine Landing',
      dateTime: new Date('2026-09-12T12:53:00'),
      quantity: 423,
      amount: 34295,
      status: 'Delivered',
    },
  ];
}
