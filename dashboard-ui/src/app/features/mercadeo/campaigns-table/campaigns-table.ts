import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

type CampaignRow = {
  campaign: string;
  leads: number;
  interesados: number;
  contactados: number;
  citas: number;
  visitas: number;
  negociaciones: number;
  apartados: number;
  ganados: number;
};

@Component({
  selector: 'app-campaigns-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './campaigns-table.html',
  styleUrls: ['./campaigns-table.scss'],
})
export class CampaignsTableComponent implements AfterViewInit {

  displayedColumns: (keyof CampaignRow)[] = [
    'campaign',
    'leads',
    'interesados',
    'contactados',
    'citas',
    'visitas',
    'negociaciones',
    'apartados',
    'ganados',
  ];

  titleKpi = '¿Qué campaña es más efectiva?';

  dataSource = new MatTableDataSource<CampaignRow>([
    { campaign: 'Leads 1 (Inversionistas) | 2025', leads: 88, interesados: 59, contactados: 27, citas: 1, visitas: 1, negociaciones: 0, apartados: 0, ganados: 0 },
    { campaign: 'Leads 2 | 2.6 MDP', leads: 84, interesados: 47, contactados: 35, citas: 1, visitas: 1, negociaciones: 0, apartados: 0, ganados: 0 },
    { campaign: 'Sitio Web', leads: 50, interesados: 25, contactados: 14, citas: 1, visitas: 0, negociaciones: 1, apartados: 1, ganados: 1 },
    { campaign: 'Leads 3 (precios) | Octubre 2025', leads: 37, interesados: 25, contactados: 12, citas: 0, visitas: 0, negociaciones: 0, apartados: 0, ganados: 0 },
  ]);

  totals = {
    leads: 0,
    interesados: 0,
    contactados: 0,
    citas: 0,
    visitas: 0,
    negociaciones: 0,
    apartados: 0,
    ganados: 0,
  };

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (r, filter) => {
      const f = filter.trim().toLowerCase();
      const haystack =
        `${r.campaign} ${r.leads} ${r.interesados} ${r.contactados} ${r.citas} ${r.visitas} ${r.negociaciones} ${r.apartados} ${r.ganados}`
          .toLowerCase();
      return haystack.includes(f);
    };

    this.recomputeTotals();
  }

  applyFilter(value: string) {
    this.dataSource.filter = (value || '').trim().toLowerCase();
    this.paginator?.firstPage();
    this.recomputeTotals();
  }

  private recomputeTotals(): void {
    const hasFilter = (this.dataSource.filter ?? '').trim().length > 0;
    const rows = hasFilter ? this.dataSource.filteredData : this.dataSource.data;

    const t = {
      leads: 0,
      interesados: 0,
      contactados: 0,
      citas: 0,
      visitas: 0,
      negociaciones: 0,
      apartados: 0,
      ganados: 0,
    };

    for (const r of rows) {
      t.leads += Number(r.leads) || 0;
      t.interesados += Number(r.interesados) || 0;
      t.contactados += Number(r.contactados) || 0;
      t.citas += Number(r.citas) || 0;
      t.visitas += Number(r.visitas) || 0;
      t.negociaciones += Number(r.negociaciones) || 0;
      t.apartados += Number(r.apartados) || 0;
      t.ganados += Number(r.ganados) || 0;
    }

    this.totals = t;
  }

  exportCSV(filename = 'campanias.csv') {
    const rows = (this.dataSource.filter ?? '').trim()
      ? this.dataSource.filteredData
      : this.dataSource.data;

    const headers = this.displayedColumns;
    const lines = [
      headers.join(','),
      ...rows.map(r => headers.map(h => this.csvCell((r as any)[h])).join(',')),
      // ✅ fila total al final del CSV
      ['Total', this.totals.leads, this.totals.interesados, this.totals.contactados, this.totals.citas, this.totals.visitas, this.totals.negociaciones, this.totals.apartados, this.totals.ganados]
        .map(v => this.csvCell(v)).join(',')
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();

    URL.revokeObjectURL(url);
  }

  private csvCell(value: any) {
    const s = String(value ?? '');
    const escaped = s.replace(/"/g, '""');
    return /[",\n]/.test(escaped) ? `"${escaped}"` : escaped;
  }
}
