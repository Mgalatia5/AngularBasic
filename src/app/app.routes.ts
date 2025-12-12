
import { Routes } from '@angular/router';
import { roleGuard } from './services/role-guard';
import { permissionGuard } from './services/permission-guard';
import { DashboardComponent } from './components/home/dashboard-component/dashboard-component';
import { ForbiddenComponent } from './components/status/forbidden-component/forbidden-component';
import { LoginComponent } from './components/auth/login-component/login-component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    component: DashboardComponent,
    canActivate: [roleGuard, permissionGuard], // Combine guards
    data: {
      requiredRole: 'ROLE_ADMIN',
      requiredPermissions: ['CREATE_USER'] // Example
      // roles: 'ROLE_ADMIN',
      // permissions: ['CREATE_USER'] // Example
    }
  },
  { path: 'forbidden', component: ForbiddenComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
