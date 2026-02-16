import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { RubriqueModel } from '../models/rubrique.model';



@Injectable({
    providedIn: 'root'
  })
  export class RubriqueService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllRubrique():Observable<RubriqueModel[]>{
      return this.httpClient.get<RubriqueModel[]>(`${environment.backendHost}Rubrique/List`)
    }
  
    public getIdRubrique(id:number){
      return this.httpClient.get(`${environment.backendHost}Rubrique/Find/${id}`)
    }
  
    public saveRubrique(rubrique:RubriqueModel[]){
      return this.httpClient.post(`${environment.backendHost}Rubrique/Save`,rubrique,{observe:'response'})
        .pipe(map(data =>{}))
    }
    
    /*  
    public saveAgent(agent:AgentModel[]){
      return this.httpClient.post(`${environment.backendHost}Agent/Save`,agent,{observe:'response'})
        .pipe(map(data =>{}))
    }
   */
  
    public deleteRubrique(id:number){
      return this.httpClient.delete(`${environment.backendHost}Rubrique/Delete/${id}`)
    }
  

}



