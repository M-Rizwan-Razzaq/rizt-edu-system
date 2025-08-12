import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  userData: any;

  constructor(private userService: Myservice) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('AuthUser');

    if (storedUser) {
      const userId = JSON.parse(storedUser)?.id;

      this.userService.getUsers().subscribe((data) => {
        this.userData = data.find((user: any) => user.id === userId);
      });
    }
  }
}
