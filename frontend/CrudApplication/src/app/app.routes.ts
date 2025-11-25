import { Routes } from '@angular/router';
import { StudentData } from './pages/student-data/student-data';
import { Products } from './pages/products/products';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { AuthGuard } from './guards/auth-guard';
import { GuestGuard } from './guards/guest-guard';
import { AdminLayout } from './pages/layouts/admin-layout/admin-layout';
import { ClientLayout } from './pages/layouts/client-layout/client-layout';

export const routes: Routes = [

  {
    path: 'login',
    component: Login,
    canActivate: [GuestGuard]
  },
  {
    path: 'register',
    component: Register,
    canActivate: [GuestGuard]
  },

  {
    path: '',
    component: ClientLayout,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: '/admin', pathMatch: 'full'},
    ]
  },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: Products },
      { path: 'student-data', component: StudentData }
    ]
  },

  { path: '**', redirectTo: '', pathMatch: 'full' }
];

