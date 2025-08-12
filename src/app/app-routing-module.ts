import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Context } from './Components/context/context';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './layout/dashboard/dashboard';
import { Courses } from './layout/courses/courses';
import { Assignment } from './layout/assignment/assignment';
import { Profile } from './layout/profile/profile';
import { Register } from './Auth/register/register';
import { Login } from './Auth/login/login';
import { Personaldetail } from './Auth/personaldetail/personaldetail';
import { authGuard } from './auth-guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'personaldetail', component: Personaldetail },

  // Static content routes (optional layout)

  // Protected layout + nested routes
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard], // Enable this when auth guard is working
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'courses', component: Courses },
      { path: 'assignments', component: Assignment },
      { path: 'profile', component: Profile },
      { path: 'about', component: About },
      { path: 'context', component: Context },
      { path: 'home', component: Home },
    ],
  },

  // Wildcard / not-found fallback (optional)
  { path: '**', redirectTo: 'register' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
