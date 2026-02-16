import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { EchelonModel } from '../models/echelon.model';




@Injectable({
    providedIn: 'root'
  })
  export class EchelonService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllEchelon():Observable<EchelonModel[]>{
      return this.httpClient.get<EchelonModel[]>(`${environment.backendHost}Echelon/List`)
    }
  
    public getIdEchelon(id:number){
      return this.httpClient.get(`${environment.backendHost}Echelon/Find/${id}`)
    }
  
    public saveEchelon(echelon:EchelonModel[]){
      return this.httpClient.post(`${environment.backendHost}Echelon/Save`,echelon,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteEchelon(id:number){
      return this.httpClient.delete(`${environment.backendHost}Echelon/Delete/${id}`)
    }
   
  
}
// 