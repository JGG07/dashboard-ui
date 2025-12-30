import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

type SourceRow = {
  source: string;
  deals: number;
  interesados: number;
  contactados: number;
  citas: number;
  visitas: number;
  negociaciones: number;
  apartados: number;
};

@Component({
  selector: 'app-sources-table',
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
  templateUrl: './sources-table.html',
  styleUrls: ['./sources-table.scss'],
})

export class SourcesTable implements AfterViewInit {
  displayedColumns: (keyof SourceRow)[] = [
    'source',
    'deals',
    'interesados',
    'contactados',
    'citas',
    'visitas',
    'negociaciones',
    'apartados',
  ];

  dataSource = new MatTableDataSource<SourceRow>(this.buildMockRows());

  totals = {
    deals: 0,
    interesados: 0,
    contactados: 0,
    citas: 0,
    visitas: 0,
    negociaciones: 0,
    apartados: 0,
  };

  titleKpi = '¿Cuáles son las fuentes más efectivas?';

  private recomputeTotals(): void {
    const hasFilter = (this.dataSource.filter ?? '').trim().length > 0;
    const rows = hasFilter ? this.dataSource.filteredData : this.dataSource.data;

    const t = {
      deals: 0,
      interesados: 0,
      contactados: 0,
      citas: 0,
      visitas: 0,
      negociaciones: 0,
      apartados: 0,
    };

    for (const r of rows) {
      t.deals += Number(r.deals) || 0;
      t.interesados += Number(r.interesados) || 0;
      t.contactados += Number(r.contactados) || 0;
      t.citas += Number(r.citas) || 0;
      t.visitas += Number(r.visitas) || 0;
      t.negociaciones += Number(r.negociaciones) || 0;
      t.apartados += Number(r.apartados) || 0;
    }

    this.totals = t;
  }

  private buildMockRows(): SourceRow[] {
    const base: SourceRow[] = [
      { source: 'Facebook', deals: 35, interesados: 30, contactados: 24, citas: 12, visitas: 9, negociaciones: 5, apartados: 2 },
      { source: 'Google Ads', deals: 42, interesados: 36, contactados: 28, citas: 15, visitas: 10, negociaciones: 7, apartados: 3 },
      { source: 'Orgánico', deals: 18, interesados: 16, contactados: 12, citas: 7, visitas: 5, negociaciones: 3, apartados: 1 },
      { source: 'Referidos', deals: 25, interesados: 22, contactados: 18, citas: 10, visitas: 7, negociaciones: 5, apartados: 2 },
    ];

    return Array.from({ length: 40 }, (_, i) => {
      const b = base[i % base.length];
      const bump = 1 + ((i % 7) * 0.04);
      return {
        source: `${b.source} #${i + 1}`,
        deals: Math.round(b.deals * bump),
        interesados: Math.round(b.interesados * bump),
        contactados: Math.round(b.contactados * bump),
        citas: Math.round(b.citas * bump),
        visitas: Math.round(b.visitas * bump),
        negociaciones: Math.round(b.negociaciones * bump),
        apartados: Math.round(b.apartados * bump),
      };
    });
  }

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;

    // filtro global (busca por cualquier columna)
    this.dataSource.filterPredicate = (data, filter) => {
      const f = filter.trim().toLowerCase();
      return Object.values(data).some(v => String(v).toLowerCase().includes(f));
    };

    this.recomputeTotals();
  }

  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
    this.recomputeTotals();
  }

  exportCSV(filename = 'deals_by_source.csv') {
    const rows = this.dataSource.filteredData.length ? this.dataSource.filteredData : this.dataSource.data;

    const headers = this.displayedColumns.map(c => c.toString());
    const csv = [
      headers.join(','),
      ...rows.map(r =>
        this.displayedColumns
          .map(col => this.csvCell((r as any)[col]))
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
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

  protected readonly HTMLInputElement = HTMLInputElement;
}
