import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TemplateComponent} from "./template.component";
import { RubriqueComponent } from '../Salaire/rubrique/rubrique.component';
import { PaysComponent } from '../Salaire/pays/pays.component';
import { FonctionComponent } from '../Salaire/fonction/fonction.component';
import { TitreComponent } from '../Salaire/titre/titre.component';
import { SituationMComponent } from '../Salaire/situation-m/situation-m.component';
import { InstitutionComponent } from '../Salaire/institution/institution.component';
import { MoisComponent } from '../Salaire/mois/mois.component';
import { AnneeComponent } from '../Salaire/annee/annee.component';
import { ModePComponent } from '../Salaire/mode-p/mode-p.component';
import { SensComponent } from '../Salaire/sens/sens.component';
import { PorteeComponent } from '../Salaire/portee/portee.component';
import { TypeRubriqueComponent } from '../Salaire/type-rubrique/type-rubrique.component';
import { TypeContratComponent } from '../Salaire/type-contrat/type-contrat.component';
import { AgentComponent } from '../Salaire/agent/agent.component';
import { ContratComponent } from '../Salaire/contrat/contrat.component';
import { PrimeIComponent } from '../Salaire/prime-i/prime-i.component';
import { PrimeGComponent } from '../Salaire/prime-g/prime-g.component';
import { EchelonComponent } from '../Salaire/echelon/echelon.component';
import { NiveauComponent } from '../Salaire/niveau/niveau.component';
import { RetenueComponent } from '../Salaire/retenue/retenue.component';
import { CategorieComponent } from '../Salaire/categorie/categorie.component';
import { AgentDetailsComponent } from '../Salaire/agent-details/agent-details.component';
import { BulletinSalaireComponent } from '../Salaire/bulletin-salaire/bulletin-salaire.component';
import { GrilleSalarialeComponent } from '../Salaire/grille-salariale/grille-salariale.component';
import { GrilleFiscaleComponent } from '../Salaire/grille-fiscale/grille-fiscale.component';
import { HomeComponent } from '../layout/home/home.component';
import { LoginComponent } from '../auth/login/login.component';
import { AuthGuard } from '../auth/auth.guard';
import { MailComponent } from '../Salaire/mail/mail.component';

const routes: Routes = [
  {
    path:'',component: TemplateComponent,
    children:[
      {
        path:'pays',component:PaysComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      
      {
        path:'grilleSalariale',component:GrilleSalarialeComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'grilleFiscale',component:GrilleFiscaleComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'fonction',component:FonctionComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'titre',component:TitreComponent ,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'agent',component:AgentComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'mail',component:MailComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN']}
      }
      ,
      {
        path:'annee',component:AnneeComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'mois',component:MoisComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'institution',component:InstitutionComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,
      {
        path:'situationM',component:SituationMComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'modeP',component:ModePComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'portee',component:PorteeComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },

      {
        path:'sens',component:SensComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }
      ,

    //  {
    //     path:'login',component:LoginComponent
    //   },
     /* ,
      {
        path:'admin',component:AdminComponent/*,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN']}*/
    /*  }
      ,
      {
        path:'user',component:UserComponent/*,canActivate:[AuthGuard],data:{roles:['ROLE_USER']}*/
   /*   }
      ,
      {
        path:'forbidden',component:ForbiddenComponent
      },*/
      {
        path:'home',component:HomeComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER','ROLE_USER2']}
      },
      

      {
        path:'typeRubrique',component:TypeRubriqueComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'typeContrat',component:TypeContratComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'contrat',component:ContratComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      },
      {
        path:'primeI',component:PrimeIComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER2']}
      },
      {
        path:'primeG',component:PrimeGComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER2']}
      },

      {
        path:'rubrique',component:RubriqueComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER2']}
      },
     {
        path:'echelon',component:EchelonComponent ,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER2']}
      },
      {
         path:'categorie',component:CategorieComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
       },
       {
          path:'niveau',component:NiveauComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
        }
        ,
      {
        path:'retenue',component:RetenueComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER2']}
      },
      {
        path:'bulletin',component:BulletinSalaireComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN']}
      },
      {
        path:'agent-details',component:AgentDetailsComponent,canActivate:[AuthGuard],data:{roles:['ROLE_ADMIN','ROLE_USER']}
      }

    ]
  }



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemplateRoutingModule { }
