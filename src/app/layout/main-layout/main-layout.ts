import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  // isAuthPage = false;
  // constructor(private router: Router) {
  //   router.events.subscribe(() => {
  //     const url = router.url;
  //     this.isAuthPage = url.includes('login');
  //   });
  // }
}
