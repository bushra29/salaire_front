import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { TemplateRoutingModule } from './template-routing.module';
import { TemplateComponent } from './template.component';
import {LayoutModule} from "../layout/layout.module";
import { PaysComponent } from '../Salaire/pays/pays.component';
import { HttpClientModule } from '@angular/common/http';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxInputSearchModule } from 'ngx-input-search';
import { FonctionComponent } from '../Salaire/fonction/fonction.component';
import { SensComponent } from '../Salaire/sens/sens.component';
import { AgentComponent } from '../Salaire/agent/agent.component';
import { AnneeComponent } from '../Salaire/annee/annee.component';
import { InstitutionComponent } from '../Salaire/institution/institution.component';
import { ModePComponent } from '../Salaire/mode-p/mode-p.component';
import { PorteeComponent } from '../Salaire/portee/portee.component';
import { SituationMComponent } from '../Salaire/situation-m/situation-m.component';
import { TitreComponent } from '../Salaire/titre/titre.component';
import { RubriqueComponent } from '../Salaire/rubrique/rubrique.component';
import { TypeRubriqueComponent } from '../Salaire/type-rubrique/type-rubrique.component';
import { TypeContratComponent } from '../Salaire/type-contrat/type-contrat.component';
import { MoisComponent } from '../Salaire/mois/mois.component';
import { NiveauComponent } from '../Salaire/niveau/niveau.component';
import { RouterModule } from '@angular/router';
import { CategorieComponent } from '../Salaire/categorie/categorie.component';
import { AgentDetailsComponent } from '../Salaire/agent-details/agent-details.component';
import { BulletinSalaireComponent } from '../Salaire/bulletin-salaire/bulletin-salaire.component';
import { GrilleFiscaleComponent } from '../Salaire/grille-fiscale/grille-fiscale.component';
import { GrilleSalarialeComponent } from '../Salaire/grille-salariale/grille-salariale.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthModule } from '../auth/auth.module';

@NgModule({
  declarations: [
    TemplateComponent,
    PaysComponent,
    BulletinSalaireComponent,
    FonctionComponent,
    AgentComponent,
    AnneeComponent,
    InstitutionComponent,
    ModePComponent,
    PorteeComponent,
    SensComponent,
    SituationMComponent,
    TitreComponent,
    RubriqueComponent,
    TypeRubriqueComponent,
    TypeContratComponent,
    MoisComponent,
    NiveauComponent,
    CategorieComponent,
    AgentDetailsComponent,
    GrilleFiscaleComponent,
    GrilleSalarialeComponent,
   
  ],
  imports: [
    AuthModule,
    CommonModule,
    TemplateRoutingModule,
    LayoutModule,
    HttpClientModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    BrowserAnimationsModule,
    NgxPaginationModule,
    NgxInputSearchModule,
    Ng2SearchPipeModule,
    FormsModule,
    RouterModule
    
    
  ]
})
export class TemplateModule { }
