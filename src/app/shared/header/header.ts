import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header implements OnInit {
  constructor(private router: Router) {
    console.log('header works');
  }
   userName: string | null = null;

  ngOnInit(): void {
    const userData = localStorage.getItem('AuthUser');
    if (userData) {
      const user = JSON.parse(userData);
      this.userName = user.username;
    }
  }
  // // public isLoggedIn = localStorage.getItem('AuthUser')
  // public storedUser = localStorage.getItem('AuthUser');
  // if (storedUser) {
  //   const user = JSON.parse(storedUser);
    
  // } 
  login() {
    console.log('Login button clicked');
    this.router.navigate(['/context']);
    // this.router.navigateByUrl('/about')
    // this.router.navigateByUrl('/context', {
    //   replaceUrl: true,
    // });
  }
}
