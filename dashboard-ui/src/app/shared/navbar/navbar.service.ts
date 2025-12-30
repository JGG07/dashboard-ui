import { Injectable, TemplateRef, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavbarService {
  title = signal<string>(''); // título de la vista (opcional)
  actionsTpl = signal<TemplateRef<any> | null>(null); // filtros/acciones a renderizar en navbar

  setTitle(title: string) {
    this.title.set(title);
  }

  setActions(tpl: TemplateRef<any> | null) {
    this.actionsTpl.set(tpl);
  }

  clear() {
    this.title.set('');
    this.actionsTpl.set(null);
  }
}
