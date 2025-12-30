import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Input, PLATFORM_ID, inject } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Kpi } from '../mercadeo.models';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './kpi-cards.html',
  styleUrls: ['./kpi-cards.scss'],
})
export class KpiCardsComponent {
  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);

  @Input() title = '';
  @Input() kpis: Kpi[] = [];
}
