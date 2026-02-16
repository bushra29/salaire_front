import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { PaysModel } from '../models/pays.model';


@Injectable({
    providedIn: 'root'
  })
  export class PaysService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllPays():Observable<PaysModel[]>{
      return this.httpClient.get<PaysModel[]>(`${environment.backendHost}Pays/List`)
    }
  
    public getIdPays(id:number){
      return this.httpClient.get(`${environment.backendHost}Pays/Find/${id}`)
    }
  
    public savePays(pays:PaysModel[]){
      return this.httpClient.post(`${environment.backendHost}Pays/Save`,pays,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deletePays(id:number){
      return this.httpClient.delete(`${environment.backendHost}Pays/Delete/${id}`)
    }
   
  
}
// 