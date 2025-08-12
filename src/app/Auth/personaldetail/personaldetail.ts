import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-personaldetail',
  standalone: false,
  templateUrl: './personaldetail.html',
  styleUrl: './personaldetail.scss',
})
export class Personaldetail {
  id = '';
  username: string = '';
  email: string = '';
  phone: string = '';
  enrolledCourse: string = '';
  registrationDate: string = '';
  status: string = '';
  // password: string = '';
  // confirmPassword: string = '';
  constructor(private jsonService: Myservice, private router: Router) {}
  ngOnInit(): void {
    console.log('Register component initialized');
    const userData = localStorage.getItem('AuthUser');
    if (userData) {
      const user = JSON.parse(userData);
      this.id = user.id;
      this.username = user.username || '';
      this.email = user.email || '';
      // this.password = user.password || '';
    }
  }
  submitForm() {
    // if (this.password !== this.confirmPassword) {
    //   alert('Passwords do not match!');
    //   return;
    // }

    const userdetail = {
      id: this.id,
      username: this.username,
      email: this.email,
      // password: this.password,
      phone: '+92-' + this.phone,
      enrolledCourse: this.enrolledCourse,
      registrationDate: this.registrationDate,
      status: this.status || 'Active',
    };
    //update user details
    this.jsonService.updateUser(userdetail).subscribe(
      (response) => {
        console.log('User details updated successfully:', response);

        this.id = '';
        this.username = '';
        this.email = '';
        // this.password = '';
        // this.confirmPassword = '';
        this.phone = '';
        this.enrolledCourse = '';
        this.registrationDate = '';
        this.status = '';
        alert('Details updated successfully!');
        this.router.navigate(['/dashboard']);
      },
      (error) => {
        console.error('Error updating user details:', error);
        alert('Update failed. Please try again.');
      }
    );
    // this.jsonService.addPersonalDetail(userdetail).subscribe(
    //   (response) => {
    //     console.log('User registered successfully:', response);
    //     // Optionally, you can reset the form or redirect the user
    //     this.username = '';
    //     this.email = '';
    //     this.password = '';
    //     this.confirmPassword = '';
    //     this.phone = '';
    //     this.enrolledCourse = '';
    //     this.registrationDate = '';
    //     this.status = '';
    //     alert('Registration successful!');
    //   },
    //   (error) => {
    //     console.error('Error registering user:', error);
    //     alert('Registration failed. Please try again.');
    //   }
    // );

    // console.log('User registered:', user);
    // Here you would typically send the user data to your backend service
  }
}
