import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './Auth/login/login';
import { Register } from './Auth/register/register';
import { Header } from './shared/header/header';
import { Footer } from './shared/components/footer/footer';
import { MainLayout } from './layout/main-layout/main-layout';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FormsModule } from '@angular/forms';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Context } from './Components/context/context';
import { Sidebar } from './Components/home/sidebar/sidebar';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Dashboard } from './layout/dashboard/dashboard';
import { Courses } from './layout/courses/courses';
import { Assignment } from './layout/assignment/assignment';
import { Profile } from './layout/profile/profile';
import { Personaldetail } from './Auth/personaldetail/personaldetail';
import { Maindashboard } from './layout/maindashboard/maindashboard';
// import { DropdownModule } from 'primeng/dropdown';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    Header,
    Footer,
    MainLayout,
    Home,
    About,
    Context,
    Sidebar,
    Dashboard,
    Courses,
    Assignment,
    Profile,
    Personaldetail,
    Maindashboard,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule,
    HttpClientModule,
    RouterOutlet,
    RouterLink
    
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
