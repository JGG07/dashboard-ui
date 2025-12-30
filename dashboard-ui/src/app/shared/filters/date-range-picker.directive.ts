import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, EventEmitter, Inject, OnDestroy, Output, PLATFORM_ID } from '@angular/core';
import flatpickr from 'flatpickr';
import type { Instance } from 'flatpickr/dist/types/instance';
import { Spanish } from 'flatpickr/dist/l10n/es';

export type DateRangeValue = {
  start: Date | null;
  end: Date | null;
  text: string;
};

@Directive({
  selector: 'input[appDateRangePicker]',
  standalone: true,
})
export class DateRangePickerDirective implements AfterViewInit, OnDestroy {
  @Output() rangeChange = new EventEmitter<DateRangeValue>();

  private fp?: Instance;
  private readonly isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLInputElement>,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.fp = flatpickr(this.el.nativeElement, {
      mode: 'range',
      locale: Spanish,
      dateFormat: 'd/m/Y',
      allowInput: false,
      disableMobile: true,
      onChange: (selectedDates, _dateStr, instance) => {
        const start = selectedDates?.[0] ?? null;
        const end = selectedDates?.[1] ?? null;

        let text = '';
        if (start && end) {
          const a = instance.formatDate(start, 'd/m/Y');
          const b = instance.formatDate(end, 'd/m/Y');
          text = `${a} — ${b}`;
          instance.input.value = text;
        } else if (start) {
          text = instance.formatDate(start, 'd/m/Y');
          instance.input.value = text;
        } else {
          instance.input.value = '';
        }

        this.rangeChange.emit({ start, end, text });
      },
    });
  }

  ngOnDestroy(): void {
    this.fp?.destroy();
  }
}
