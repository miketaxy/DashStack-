import { Component } from '@angular/core';

@Component({
  selector: 'shared-loading-screen',
  imports: [],
  host: { role: 'status' },
  templateUrl: './loading-screen.component.html',
  styleUrl: './loading-screen.component.scss',
})
export class LoadingScreenComponent {}
