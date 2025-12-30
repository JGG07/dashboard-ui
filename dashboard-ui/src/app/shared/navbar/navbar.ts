import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarService } from './navbar.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  private router = inject(Router);
  navbar = inject(NavbarService);

  isMenuOpen = signal(false);

  navItems = [
    { label: 'Inicio', route: '/inicio', icon: 'home' },
    { label: 'Mercadeo', route: '/mercadeo', icon: 'chart' },
    { label: 'Comercial', route: '/comercial', icon: 'briefcase' },
  ] as const;

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());
  }

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    this.closeMenu();
  }
}
