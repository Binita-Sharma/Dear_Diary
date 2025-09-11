import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login';
import { ProfileComponent } from './pages/profile/profile.component';
import { ViewDiaryComponent } from './pages/view-diary/view-diary.component';
import { WriteDiaryComponent } from './pages/write-diary/write-diary.component';
import { CalendarComponent } from './pages/calendar/calendar.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'view-diary', component: ViewDiaryComponent },
  { path: 'view-diary/:id', component: ViewDiaryComponent },
  { path: 'write-diary', component: WriteDiaryComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: '**', redirectTo: '/home' }
];