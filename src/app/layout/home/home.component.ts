import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AuthService } from 'src/app/auth/auth.service';
import { AgentService } from 'src/app/Salaire/agent/services/agent.service';
import { InstitutionService } from 'src/app/Salaire/institution/services/institution.service';
import { HomeModel } from './home.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  home!:HomeModel[];
  agent!:any;
  totalLengthA: any;
  totalLengthI: any;
  public newAgentFormGroup!: FormGroup;

  role!:any
  roleName!:string;
  institution!:any;


  constructor(private agentService:AgentService, public authService:AuthService,public institutionService:InstitutionService) { }

  ngOnInit(): void {
    this.OnGetAllInstitution();
    this.OnGetAllAgent();
    this.role=this.authService.getRoles();
    for (let i=0;i<this.role.length;i++)
    {
      if (this.role[i]['name'] ==='ROLE_ADMIN')
      {
     this.roleName='admin';
      }
      if (this.role[i]['name'] ==='ROLE_USER')
      {
     this.roleName='Secrétaire';
      }
      if (this.role[i]['name'] ==='ROLE_USER2')
      {
     this.roleName='Comptable';
      }
    }
  }

 
  OnGetAllAgent() {
    this.agentService.getAllAgent().subscribe((data) => {
      this.agent = data;
     /* this.agents=data;
      this.agentTable=data;*/
      this.totalLengthA = this.agent.length;
      console.log("list"+this.totalLengthA)
    })
  }
  OnGetAllInstitution(){
    this.institutionService.getAllInstitution().subscribe((data) => {
      this.institution= data;
    this.totalLengthI=this.institution.length;
    console.log("list"+this.totalLengthI)
  })
  }
}
