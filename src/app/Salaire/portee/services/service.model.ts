import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { PorteeModel } from '../models/portee.models';



@Injectable({
    providedIn: 'root'
  })
  export class PorteeService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllPortee():Observable<PorteeModel[]>{
      return this.httpClient.get<PorteeModel[]>(`${environment.backendHost}Portee/List`)
    }
  
    public getIdPortee(id:number){
      return this.httpClient.get(`${environment.backendHost}Portee/Find/${id}`)
    }
  
    public savePortee(portee:PorteeModel[]){
      return this.httpClient.post(`${environment.backendHost}Portee/Save`,portee,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deletePortee(id:number){
      return this.httpClient.delete(`${environment.backendHost}Portee/Delete/${id}`)
    }
   
  
}
// 