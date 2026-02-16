import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TemplateComponent } from './template/template.component';
import {TemplateModule} from "./template/template.module";
import { NgxPaginationModule } from 'ngx-pagination';
import { FonctionComponent } from './Salaire/fonction/fonction.component';
import { TitreComponent } from './Salaire/titre/titre.component';
import { AnneeComponent } from './Salaire/annee/annee.component';
import { MoisComponent } from './Salaire/mois/mois.component';
import { InstitutionComponent } from './Salaire/institution/institution.component';
import { SituationMComponent } from './Salaire/situation-m/situation-m.component';
import { PorteeComponent } from './Salaire/portee/portee.component';
import { SensComponent } from './Salaire/sens/sens.component';
import { ModePComponent } from './Salaire/mode-p/mode-p.component';
import { NiveauComponent } from './Salaire/niveau/niveau.component';
import { TypeContratComponent } from './Salaire/type-contrat/type-contrat.component';
import { TypeRubriqueComponent } from './Salaire/type-rubrique/type-rubrique.component';
import { AgentComponent } from './Salaire/agent/agent.component';
import { PrimeGComponent } from './Salaire/prime-g/prime-g.component';
import { PrimeIComponent } from './Salaire/prime-i/prime-i.component';
import { CategorieComponent } from './Salaire/categorie/categorie.component';
import { EchelonComponent } from './Salaire/echelon/echelon.component';
import { RetenueComponent } from './Salaire/retenue/retenue.component';
import { ContratComponent } from './Salaire/contrat/contrat.component';
import { AuthComponent } from './auth/auth.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthGuard } from './auth/auth.guard';
import { AuthService } from './auth/auth.service';
import { AuthInterceptor } from './AuthInterceptor';

//import { UserService } from './JWT/_services/user.service';
//import { AuthGuard } from './JWT/_auth/auth.guard';
//import { AuthInterceptor } from './JWT/_auth/auth.interceptor';



@NgModule({
  declarations: [
    AppComponent,
    PrimeGComponent,
    PrimeIComponent,
    EchelonComponent,
    RetenueComponent,
    ContratComponent,
    //AuthComponent,
    
    /*TitreComponent,
    AnneeComponent,
    AgentComponent,
    MoisComponent,
    InstitutionComponent,
    SituationMComponent,
    PorteeComponent,
    TitreComponent,
    AnneeComponent,
    PorteeComponent,
    SituationMComponent,
    InstitutionComponent,
    MoisComponent,
    SensComponent,
    ModePComponent,
    NiveauComponent,
    TypeContratComponent,
    TypeRubriqueComponent*/

   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TemplateModule,
    HttpClientModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    BrowserAnimationsModule,
    NgxPaginationModule,
    RouterModule,
    FormsModule
    
    
    
  ],
  providers: [
    AuthGuard,
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true   
    },
    AuthService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
