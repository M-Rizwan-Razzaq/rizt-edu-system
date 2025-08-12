import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private jsonService: Myservice, private router: Router) {}
  email: string = '';
  password: string = '';

  ngOnInit(): void {
    console.log('Login component initialized');
  }

  submitForm() {
    if (!this.email || !this.password) {
      alert('Email and password are required!');
      return;
    } else {
      this.jsonService.getUsers().subscribe(
        (users) => {
          const foundUser = users.find(
            (u: any) => u.email === this.email && u.password === this.password
          );
          if (foundUser) {
            console.log('User logged in successfully:', foundUser);
            alert('Login successful!');
            this.email = '';
            this.password = '';
            localStorage.setItem('AuthUser', JSON.stringify(foundUser));
            // Navigate to the main layout or dashboard
            this.router.navigate(['/dashboard']);
            // this.router.navigate([{ outlets: { popup: ['/main-layout'] } }]);
          } else {
            console.error('Invalid email or password');
            alert('Invalid email or password');
          }
        },
        (error) => {
          console.error('Error fetching users:', error);
          alert('Login failed. Please try again.');
        }
      );
    }
  }
}
