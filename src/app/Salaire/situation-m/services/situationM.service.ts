import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { SituationMModel } from '../models/situationM.model';


@Injectable({
    providedIn: 'root'
  })
  export class SituationMService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllSituationM():Observable<SituationMModel[]>{
      return this.httpClient.get<SituationMModel[]>(`${environment.backendHost}SituationMatrimoniale/List`)
    }
  
    public getIdSituationM(id:number){
      return this.httpClient.get(`${environment.backendHost}SituationMatrimoniale/Find/${id}`)
    }
  
    public saveSituationM(situationM:SituationMModel[]){
      return this.httpClient.post(`${environment.backendHost}SituationMatrimoniale/Save`,situationM,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteSituationM(id:number){
      return this.httpClient.delete(`${environment.backendHost}SituationMatrimoniale/Delete/${id}`)
    }
   
  
}
// 