import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { About } from './components/about/about';
import { Keyboards } from './components/keyboards/keyboards';
import { Projects } from './components/projects/projects';
import { Homelab } from './components/projects/homelab/homelab';
import { Keebit } from './components/projects/keebit/keebit';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: About },
  { path: 'projects', component: Projects },
  { path: 'projects/homelab', component: Homelab },
  { path: 'projects/keebit', component: Keebit },
  { path: 'glossary', component: Keyboards },

  //leave this at the end
  { path: '**', component: HomeComponent }
];
