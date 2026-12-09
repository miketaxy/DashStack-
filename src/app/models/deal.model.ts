export type DealStatus = 'Delivered' | 'Pending' | 'Rejected';

export interface Deal {
  id: number;
  productName: string;
  image: string;
  location: string;
  dateTime: Date;
  quantity: number;
  amount: number;
  status: DealStatus;
}
