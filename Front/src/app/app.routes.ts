import { Routes } from '@angular/router';
import { HomeComponent } from './Components/Screens/home/home.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent
  }
];
