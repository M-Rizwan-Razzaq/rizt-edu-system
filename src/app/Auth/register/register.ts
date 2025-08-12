import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registeredUsers: any = {
    id: '',
    username: '',
    email: '',
    password: '',
  };

  constructor(private jsonService: Myservice, private router: Router) {}
  ngOnInit(): void {
    console.log('Register component initialized');
  }

  submitForm() {
    // if (this.password) {
    //   alert('Passwords do not match!');
    //   return;
    // }
    if (
      !this.registeredUsers.username ||
      !this.registeredUsers.email ||
      !this.registeredUsers.password
    ) {
      alert('All fields are required!');
      return;
    }
    // Check if user already exists
    this.jsonService.getUsers().subscribe((users) => {
      const existingUser = users.find(
        (user: any) => user.email === this.registeredUsers.email
      );
      if (existingUser) {
        alert('User already exists with this email!');
        return;
      }
    });
    // Proceed with registration
    this.registeredUsers.id = Math.random().toString(36).substring(2, 5); // Generate a random ID
    const { username, email, password } = this.registeredUsers;
    console.log('User registered:', { username, email, password });
    // Create user object
    const user = {
      id: this.registeredUsers.id,
      username: this.registeredUsers.username,
      email: this.registeredUsers.email,
      password: this.registeredUsers.password,
    };
    // Add user to the service
    this.jsonService.addUser(user).subscribe((response) => {
      console.log('User registered successfully:', response);
      // Optionally, you can reset the form or redirect the user

      this.registeredUsers.username = '';
      this.registeredUsers.email = '';
      this.registeredUsers.password = '';
      alert('Registration successful!');
      localStorage.setItem('AuthUser', JSON.stringify(user)); // Store user data in local storage
      this.router.navigate(['/personaldetail']); // Redirect to personal detail page after successful registration
    });
    // const user = {
    //   username: this.username,
    //   email: this.email,
    //   password: this.password,
    // };
    // this.jsonService.addUser(user).subscribe(
    //   (response) => {
    //     console.log('User registered successfully:', response);
    //     // Optionally, you can reset the form or redirect the user
    //     this.username = '';
    //     this.email = '';
    //     this.password = '';

    //     alert('Registration successful!');
    //     // if (response && response.length > 0) {
    //     //   localStorage.setItem('AuthUser', JSON.stringify(response[0])); // Store the first user in local storage
    //     //   console.log('User data stored in local storage:', response[0]);
    //     // } else {
    //     //   alert('Invalid credentials');
    //     // }
    //     localStorage.setItem('AuthUser', JSON.stringify(user)); // Store user data in local storage

    //     this.router.navigate(['/personaldetail']); // Redirect to login page after successful registration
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
