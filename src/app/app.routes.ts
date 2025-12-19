import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
//John Paul Elvambuens
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
// John Paul Elvambuens 
  {
    path: 'course/:code',
    loadComponent: () => import('./course/course.page').then( m => m.CoursePage)
  },

];
