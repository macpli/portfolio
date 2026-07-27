import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { About } from './components/about/about';
import { Keyboards } from './components/keyboards/keyboards';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: About },
  { path: 'glossary', component: Keyboards },


  //leave this at the end
  { path: '**', component: HomeComponent }
];
