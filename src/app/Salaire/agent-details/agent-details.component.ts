import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { AgentModel } from '../agent/models/agent.model';
import { AgentService } from '../agent/services/agent.service';

@Component({
  selector: 'app-agent-details',
  templateUrl: './agent-details.component.html',
  styleUrls: ['./agent-details.component.css']
})
export class AgentDetailsComponent implements OnInit {

  agent!: AgentModel;
  
  constructor(private router: Router,private agentService: AgentService,private activatedRoute:ActivatedRoute) { }

  ngOnInit(): void {

    let id = +this.activatedRoute.snapshot.params['id']
    this.agentService.getIdAgent(id).pipe(
      map(data=> this.agent=data as AgentModel)
    ).subscribe()
    
  }

  }


