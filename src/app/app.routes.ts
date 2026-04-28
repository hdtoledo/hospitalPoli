import { Routes } from '@angular/router';
import { HospitalPoliComponent } from './components/hospital-poli/hospital-poli.component';
import { CitasListComponent } from './components/citas-list/citas-list.component';

export const routes: Routes = [
  { path: '', component: HospitalPoliComponent },
  { path: 'citas', component: CitasListComponent },
];
