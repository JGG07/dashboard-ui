import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexPlotOptions,
  ApexStroke,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  ApexFill,
} from 'ng-apexcharts';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

type Mode = 'count' | 'percent';

@Component({
  selector: 'app-open-lost-won',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule, MatButtonToggleModule],
  templateUrl: './open-lost-won.html',
  styleUrls: ['./open-lost-won.scss'],
})
export class OpenLostWonComponent {
  mode: Mode = 'count';

  // Categorías (etapas)
  private categories = ['Interesado', 'Contactado', 'Cita', 'Visita', 'Negociación', 'Apartado'];

  // Mock: (ajústalo a tu data real)
  private abiertos = [108, 24, 7, 8, 1, 3];
  private perdidos = [117, 93, 2, 8, 3, 0];
  private ganados = [0, 0, 0, 0, 0, 2];

  series: ApexAxisChartSeries = [];
  chart!: ApexChart;
  plotOptions!: ApexPlotOptions;
  dataLabels!: ApexDataLabels;
  xaxis!: ApexXAxis;
  yaxis!: ApexYAxis;
  legend!: ApexLegend;
  grid!: ApexGrid;
  stroke!: ApexStroke;
  tooltip!: ApexTooltip;
  fill!: ApexFill;
  colors!: string[];

  titleKpi = '¿Qué no está funcionando?';

  constructor() {
    this.buildOptions();
  }

  onModeChange(m: Mode) {
    this.mode = m;
    this.buildOptions();
  }

  private buildOptions() {

    // Ordenar por total desc (se ve más pro)
    const rows = this.categories.map((name, i) => ({
      name,
      a: this.abiertos[i] ?? 0,
      p: this.perdidos[i] ?? 0,
      g: this.ganados[i] ?? 0,
    }))
      .sort((r1, r2) => (r2.a + r2.p + r2.g) - (r1.a + r1.p + r1.g));

    const cats = rows.map(r => r.name);
    const a = rows.map(r => r.a);
    const p = rows.map(r => r.p);
    const g = rows.map(r => r.g);

    this.series = [
      { name: 'Abiertos', data: a },
      { name: 'Perdidos', data: p },
      { name: 'Ganados', data: g },
    ];

    this.chart = {
      type: 'bar',
      height: 420,
      stacked: true,
      stackType: this.mode === 'percent' ? '100%' : undefined,
      toolbar: { show: false },
      background: 'transparent',
      foreColor: '#fff',
    };

    this.plotOptions = {
      bar: {
        horizontal: true,
        barHeight: '62%',
        borderRadius: 10,
        dataLabels: {
          total: {
            enabled: this.mode === 'count',
            style: { fontSize: '12px', fontWeight: 800 },
          },
        },
      },
    };

    this.dataLabels = {
      enabled: true,
      formatter: (val: number) => {
        if (!val) return '';
        return this.mode === 'percent' ? `${val.toFixed(0)}%` : `${Math.round(val)}`;
      },
      style: { fontSize: '12px', fontWeight: 700 },
      dropShadow: { enabled: false },
    };

    this.xaxis = {
      categories: cats,
      labels: {
        formatter: (v: string) => this.mode === 'percent' ? `${v}%` : v,
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    };

    this.yaxis = {
      labels: { style: { fontSize: '13px', fontWeight: 700 } },
    };

    this.grid = {
      borderColor: 'rgba(255,255,255,0.10)',
      strokeDashArray: 4,
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: false } },
    };

    this.stroke = {
      width: 2,
      colors: ['rgba(0,0,0,0)'],
    };

    this.fill = { opacity: 1 };

    this.legend = {
      position: 'bottom',
      labels: { colors: '#fff' },
      itemMargin: { horizontal: 12, vertical: 6 },
    };

    this.tooltip = {
      theme: 'dark',
      shared: true,
      intersect: false,
      y: {
        formatter: (val: number) => this.mode === 'percent' ? `${val.toFixed(1)}%` : `${val}`,
      },
    };

    this.colors = ['#60A5FA', '#F87171', '#34D399'];
  }
}
