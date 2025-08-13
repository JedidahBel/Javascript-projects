import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layouts/layout/layout.component';
import { DetailsLayoutComponent } from './layouts/details-layout/details-layout.component';
import { CorporateRegistrationComponent } from './pages/corporate-registration/corporate-registration.component';
import { IndividualRegistrationComponent } from './pages/individual-registration/individual-registration.component';
import { RegistrationTypeComponent } from './pages/registration-type/registration-type.component';
import { ServicesSelectionComponent } from './pages/services-selection/services-selection.component';
import { SummitDetailsComponent } from './pages/summit-details/summit-details.component';

const routes: Routes = [
  {
    path: '',
    component: SummitDetailsComponent,
    children: [
      { path: '', redirectTo: 'details', pathMatch: 'full' },
      { path: 'details', component: SummitDetailsComponent },
    ],
  },
  
  {
    path: 'register',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'type', pathMatch: 'full' },
      { path: 'type', component: RegistrationTypeComponent },
      { path: 'individual', component: IndividualRegistrationComponent },
      { path: 'corporate', component: CorporateRegistrationComponent },
      { path: 'services', component: ServicesSelectionComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
