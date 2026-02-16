import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { ModePModel } from '../models/modeP.model';



@Injectable({
    providedIn: 'root'
  })
  export class ModePService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllModeP():Observable<ModePModel[]>{
      return this.httpClient.get<ModePModel[]>(`${environment.backendHost}ModeDePaiement/List`)
    }
  
    public getIdModeP(id:number){
      return this.httpClient.get(`${environment.backendHost}ModeDePaiement/Find/${id}`)
    }
  
    public saveModeP(modeP:ModePModel[]){
      return this.httpClient.post(`${environment.backendHost}ModeDePaiement/Save`,modeP,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteModeP(id:number){
      return this.httpClient.delete(`${environment.backendHost}ModeDePaiement/Delete/${id}`)
    }
   
  
}
// 