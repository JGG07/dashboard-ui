import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Input, PLATFORM_ID, inject } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LineChartOptions } from '../mercadeo.models';

@Component({
  selector: 'app-kpi-line-chart',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './kpi-line-chart.html',
  styleUrls: ['./kpi-line-chart.scss'],
})
export class KpiLineChartComponent {
  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);

  @Input() lineChartOptions?: Partial<LineChartOptions>;
}
