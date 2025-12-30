import {
  Component,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { SourcesTable } from './sources-table/sources-table';
import { isPlatformBrowser } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ReasonsDonutComponent } from './reasons-donut/reasons-donut';
import { DateRangePickerDirective, DateRangeValue } from '../../shared/filters/date-range-picker.directive';

import type {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexStroke,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis
} from 'ng-apexcharts';
import {OpenLostWonComponent} from './open-lost-won/open-lost-won';
import {CampaignsTableComponent} from './campaigns-table/campaigns-table';
import {KpiCardsComponent} from './kpi-cards/kpi-cards';
import {KpiLineChartComponent} from './kpi-line-chart/kpi-line-chart';

type Kpi = {     label: string;
  value: number;
  delta?: number;        // % vs periodo anterior (ej: 12.4)
  icon?: string;         // por ahora texto/emoji, luego ponemos íconos pro
  spark: (number | null)[];
  };

export type LineChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  tooltip: ApexTooltip;
  legend: ApexLegend;
  grid: ApexGrid;
};

@Component({
  selector: 'app-mercadeo',
  standalone: true,
  imports: [NgApexchartsModule, SourcesTable, ReasonsDonutComponent, OpenLostWonComponent, CampaignsTableComponent, KpiCardsComponent, KpiLineChartComponent, DateRangePickerDirective],
  templateUrl: './mercadeo.html',
  styleUrls: ['./mercadeo.scss'],
})
export class MercadeoComponent {

  dateStart: Date | null = null;
  dateEnd: Date | null = null;

  onRangeChange(v: DateRangeValue) {
    this.dateStart = v.start;
    this.dateEnd = v.end;
  }

  applyFilters() {
    // Aquí ya aplicas tu lógica real:
    // - fuentes seleccionadas
    // - asesores seleccionados
    // - fechaStart/fechaEnd
    console.log('Filtrar con:', this.dateStart, this.dateEnd);
  }

  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);

  titleKpi1 = '¿La estrategia nos entrega suficientes Leads de calidad?';

  kpis: Kpi[] = [
    { label: 'Leads', value: 120, delta: 8.2, icon: '💼', spark: [10,12,9,15,7,11]},
    { label: 'Interesados', value: 98, delta: 4.1, icon: '👀', spark: [8,10,6,12,5,9] },
    { label: 'Contactados', value: 76, delta: -2.6, icon: '📞', spark: [6,8,5,10,4,7] },
    { label: 'Citas', value: 44, delta: 6.0, icon: '📅', spark: [4,6,3,8,3,5] },
    { label: 'Visitas', value: 31, delta: 1.8, icon: '🏠', spark: [3,5,2,6,2,4] },
    { label: 'Negociaciones', value: 18, delta: 3.3, icon: '🤝', spark: [2,4,1,5,1,3] },
    { label: 'Apartados', value: 9, delta: 0.5, icon: '✅', spark: [1,2,1,3,1,2] },
  ];

  // Mock (luego lo conectamos al backend)
  dealsDates = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'];
  dealsCounts = [10, 12, 9, 15, 7, 11];
  interesados = [8, 10, 6, 12, 5, 9];
  contactados = [6, 8, 5, 10, 4, 7];
  citas = [4, 6, 3, 8, 3, 5];
  visitas = [3, 5, 2, 6, 2, 4];
  negociaciones = [2, 4, 1, 5, 1, 3];
  apartados = [1, 2, 1, 3, 1, 2];

  lineChartOptions?: Partial<LineChartOptions>;

  constructor() {
    if (this.isBrowser) {
      this.buildLineChart();
    }
  }

  private buildLineChart() {
    this.lineChartOptions = {
      series: [
        { name: 'Leads', data: this.dealsCounts },
        { name: 'Interesados', data: this.interesados },
        { name: 'Contactados', data: this.contactados },
        { name: 'Citas', data: this.citas },
        { name: 'Visitas', data: this.visitas },
        { name: 'Negociaciones', data: this.negociaciones },
        { name: 'Apartados', data: this.apartados },
      ],
      chart: {
        type: 'line',
        height: 420,
        background: '#1F1D1C',
        foreColor: '#FFFFFF',
        toolbar: { show: true },
        zoom: { enabled: true },
      },
      stroke: {
        curve: 'straight',
        width: 3,
      },
      dataLabels: {
        enabled: true,
      },
      xaxis: {
        categories: this.dealsDates,
        labels: { rotate: -90 },
      },
      yaxis: {
        title: { text: 'Número de Tratos' },
      },
      tooltip: {
        theme: 'dark',
      },
      legend: {
        position: 'top',
      },
      grid: {
        borderColor: 'rgba(255,255,255,0.15)',
      },
    };
  }
}
