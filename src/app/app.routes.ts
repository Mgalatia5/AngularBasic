import { HomeComponent } from './views/home-component/home-component';
import { App } from './app';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {path: '', component: HomeComponent},
    // Wildcard route (optional)
  { path: '**', redirectTo: '' }
];
