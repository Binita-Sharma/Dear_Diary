import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
//import { RegisterComponent } from './pages/register/register';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { WriteDiaryComponent } from './pages/write-diary/write-diary.component';
import { ViewDiaryComponent } from './pages/view-diary/view-diary.component';
import { authGuard} from './guard/auth-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  //{ path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'write', component: WriteDiaryComponent, canActivate: [authGuard] },
  { path: 'view', component: ViewDiaryComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];