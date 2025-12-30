import { AfterViewInit, Component, PLATFORM_ID, ViewChild, inject, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

import type {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive,
  ApexTooltip
} from 'ng-apexcharts';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Subscription } from 'rxjs';

type ReasonRow = { reason: string; deals: number };

type DonutOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  responsive: ApexResponsive[];
};

@Component({
  selector: 'app-reasons-donut',
  standalone: true,
  imports: [
    CommonModule,
    NgApexchartsModule,
    MatTableModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule
  ],
  templateUrl: './reasons-donut.html',
  styleUrls: ['./reasons-donut.scss'],
})
export class ReasonsDonutComponent implements AfterViewInit, OnDestroy {

  titleKpi = '¿Qué no está funcionando?';

  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('leftCol') leftCol!: ElementRef<HTMLDivElement>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: (keyof ReasonRow)[] = ['reason', 'deals'];
  dataSource = new MatTableDataSource<ReasonRow>(this.buildMockRows(30));

  /** ✅ Total global (respeta filtro, NO respeta paginación) */
  totalDealsAll = 0;

  /** (Opcional) Total de la página visible */
  totalDealsPage = 0;

  /** Donut (centro) */
  totalDeals = 0;

  donutOptions?: Partial<DonutOptions>;

  private sub = new Subscription();

  private buildMockRows(count = 30): ReasonRow[] {
    const base: ReasonRow[] = [
      { reason: 'No contesta', deals: 18 },
      { reason: 'Sin presupuesto', deals: 12 },
      { reason: 'No le interesa', deals: 9 },
      { reason: 'Ya compró', deals: 7 },
      { reason: 'Fuera de zona', deals: 5 },
      { reason: 'Otro', deals: 4 },
    ];

    return Array.from({ length: count }, (_, i) => {
      const b = base[i % base.length];
      const bump = 1 + ((i % 10) * 0.07);
      return {
        reason: `${b.reason} #${i + 1}`,
        deals: Math.max(1, Math.round(b.deals * bump)),
      };
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;

    this.dataSource.filterPredicate = (row, filter) =>
      `${row.reason} ${row.deals}`.toLowerCase().includes(filter);

    // ✅ Cada que cambia filtro/sort/página, aquí recibes SOLO lo renderizado (ya paginado)
    this.sub.add(
      this.dataSource.connect().subscribe(renderedRows => {
        // total página
        this.totalDealsPage = renderedRows.reduce((acc, r) => acc + r.deals, 0);

        // total global (filtrado)
        const base = this.dataSource.filteredData.length
          ? this.dataSource.filteredData
          : this.dataSource.data;

        this.totalDealsAll = base.reduce((acc, r) => acc + r.deals, 0);
      })
    );

    queueMicrotask(() => this.rebuild());
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
    this.rebuild();
  }

  private rebuild() {
    const rowsRaw = this.dataSource.filteredData.length
      ? this.dataSource.filteredData
      : this.dataSource.data;

    // ✅ Total REAL (para centro del donut y para coherencia)
    this.totalDeals = rowsRaw.reduce((acc, r) => acc + r.deals, 0);

    const rows = [...rowsRaw].sort((a, b) => b.deals - a.deals);
    const top = rows.slice(0, 6);
    const rest = rows.slice(6);
    const otros = rest.reduce((acc, r) => acc + r.deals, 0);

    const chartRows = otros > 0 ? [...top, { reason: 'Otros', deals: otros }] : top;

    this.donutOptions = {
      series: chartRows.map(r => r.deals),
      labels: chartRows.map(r => r.reason),
      chart: {
        type: 'donut',
        height: 320,
        background: 'transparent',
        foreColor: '#fff',
        toolbar: { show: false },
      },
      legend: {
        position: 'bottom',
        fontSize: '12px',
        itemMargin: { horizontal: 8, vertical: 4 },
        labels: { colors: '#fff' },
      },
      dataLabels: { enabled: true },
      plotOptions: {
        pie: {
          donut: {
            size: '68%',
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total',
                formatter: () => String(this.totalDeals),
              },
            },
          },
        },
      },
      tooltip: { theme: 'dark' },
      responsive: [
        {
          breakpoint: 980,
          options: {
            chart: { height: 280 },
            legend: { position: 'bottom' },
          },
        },
      ],
    };
  }

  exportCSV(filename = 'razones.csv') {
    const rows = this.dataSource.filteredData.length ? this.dataSource.filteredData : this.dataSource.data;
    const csv = ['reason,deals', ...rows.map(r => `"${r.reason.replace(/"/g, '""')}",${r.deals}`)].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}
