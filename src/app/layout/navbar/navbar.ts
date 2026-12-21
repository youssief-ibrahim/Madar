import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  isMenuOpen = signal(false);

  navLinks = [
    { label: 'الرئيسية', path: '/home' },
    { label: 'من نحن', path: '/about' },
    { label: 'الخدمات', path: '/services' },
    { label: 'تواصل معنا', path: '/contact' }
  ];

  toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}