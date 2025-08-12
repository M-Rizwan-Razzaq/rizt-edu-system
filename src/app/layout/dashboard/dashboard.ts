import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  constructor(private jsonServie: Myservice) {}
  searchTerm: string = '';
  users: any[] = [];
  ngOnInit(): void {
    this.jsonServie.getUsers().subscribe((data) => {
      this.users = data;
    });
  }
  filteredUsers() {
    if (!this.searchTerm) return this.users;

    const term = this.searchTerm.toLowerCase();
    return this.users.filter(
      (user: any) =>
        user.name.toLowerCase().includes(term) || user.email.includes(term)
    );
  }
}
