import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { About } from './components/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: About },

  //leave this at the end
  { path: '**', component: HomeComponent }
];
