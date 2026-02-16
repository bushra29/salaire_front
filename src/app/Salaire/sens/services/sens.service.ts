import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { SensModel } from '../models/sens.model';


@Injectable({
    providedIn: 'root'
  })
  export class SensService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllSens():Observable<SensModel[]>{
      return this.httpClient.get<SensModel[]>(`${environment.backendHost}Sens/List`)
    }
  
    public getIdSens(id:number){
      return this.httpClient.get(`${environment.backendHost}Sens/Find/${id}`)
    }
  
    public saveSens(sens:SensModel[]){
      return this.httpClient.post(`${environment.backendHost}Sens/Save`,sens,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteSens(id:number){
      return this.httpClient.delete(`${environment.backendHost}Sens/Delete/${id}`)
    }
   
  
}
// 