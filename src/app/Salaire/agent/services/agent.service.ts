import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { AgentModel } from '../models/agent.model';
import { FonctionModel } from '../../fonction/models/fonction.model';


@Injectable({
    providedIn: 'root'
  })
  export class AgentService {
  
    constructor(private httpClient: HttpClient) { }

    public getAllAgent():Observable<AgentModel[]>{
      return this.httpClient.get<AgentModel[]>(`${environment.backendHost}Agent/List`)
    }
  
    public getIdAgent(id:number){
      return this.httpClient.get(`${environment.backendHost}Agent/Find/${id}`)
    }
    public getNbreAgent(agent:AgentModel[]){
      return this.httpClient.get(`${environment.backendHost}Agent/Nbre`)
    }

   public searchAgent(keyword:String){
      return this.httpClient.get(`${environment.backendHost}Agent/Search/${keyword}`)
    }
  
    public saveAgent(agent:AgentModel[]){
      return this.httpClient.post(`${environment.backendHost}Agent/Save`,agent,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteAgent(id:number){
      return this.httpClient.delete(`${environment.backendHost}Agent/Delete/${id}`)
    }

    public getFonctValues():Observable<any>{
      return this.httpClient.get<FonctionModel[]>(`${environment.backendHost}fonction`);}
      

      public activerAgent(id:number){
        return this.httpClient.get(`${environment.backendHost}Agent/ActiverAgent/${id}`)
      }
    }
  



