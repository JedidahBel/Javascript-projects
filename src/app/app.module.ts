import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SummitHeaderComponent } from './components/summit-header/summit-header.component';
import { GlobusHeaderComponent } from './components/globus-header/globus-header.component';
import { SummitDetailsComponent } from './pages/summit-details/summit-details.component';
import { LayoutComponent } from './layouts/layout/layout.component';
import { GlobusFooterComponent } from './components/globus-footer/globus-footer.component';
import { RegistrationTypeComponent } from './pages/registration-type/registration-type.component';
import { StepIndicatorComponent } from './components/step-indicator/step-indicator.component';
import { IndividualRegistrationComponent } from './pages/individual-registration/individual-registration.component';
import { CorporateRegistrationComponent } from './pages/corporate-registration/corporate-registration.component';
import { ServicesSelectionComponent } from './pages/services-selection/services-selection.component';
import { DetailsLayoutComponent } from './layouts/details-layout/details-layout.component';

@NgModule({
  declarations: [
    AppComponent,
    SummitHeaderComponent,
    GlobusHeaderComponent,
    SummitDetailsComponent,
    LayoutComponent,
    GlobusFooterComponent,
    RegistrationTypeComponent,
    StepIndicatorComponent,
    IndividualRegistrationComponent,
    CorporateRegistrationComponent,
    ServicesSelectionComponent,
    DetailsLayoutComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
