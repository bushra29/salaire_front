import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { ContratModel } from '../models/contrat.model';





@Injectable({
    providedIn: 'root'
  })
  export class ContratService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllContrat():Observable<ContratModel[]>{
      return this.httpClient.get<ContratModel[]>(`${environment.backendHost}Contrat/List`)
    }
  
    public getIdContrat(id:number){
      return this.httpClient.get(`${environment.backendHost}Contrat/Find/${id}`)
    }
  
    public saveContrat(contrat:ContratModel[]){
      return this.httpClient.post(`${environment.backendHost}Contrat/Save`,contrat,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteContrat(id:number){
      return this.httpClient.delete(`${environment.backendHost}Contrat/Delete/${id}`)
    }
   
    public activerContrat(id:number){
      return this.httpClient.get(`${environment.backendHost}Contrat/ActiverContrat/${id}`)
    }

    
  
}
// 