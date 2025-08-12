import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  menuItems: string[] = [
    'Dashboard',
    'Spare Parts',
    'Orders',
    'Services',
    'Contact Us',
  ];
  showMenu = false;
  logout() {
    localStorage.removeItem('AuthUser');
    window.location.href = '/login';
  }
  toggleMenu() {
    this.showMenu = !this.showMenu;
  }
}
