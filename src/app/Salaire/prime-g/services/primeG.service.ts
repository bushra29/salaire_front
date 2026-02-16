import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { PrimeGModel } from '../models/primeG.model';





@Injectable({
    providedIn: 'root'
  })
  export class PrimeGService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllPrimeG():Observable<PrimeGModel[]>{
      return this.httpClient.get<PrimeGModel[]>(`${environment.backendHost}PrimeGlobale/List`)
    }
  
    public getIdPrimeG(id:number){
      return this.httpClient.get(`${environment.backendHost}PrimeGlobale/Find/${id}`)
    }
  
    public savePrimeG(primeGlobale:PrimeGModel[]){
      return this.httpClient.post(`${environment.backendHost}PrimeGlobale/save`,primeGlobale,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deletePrimeG(id:number){
      return this.httpClient.delete(`${environment.backendHost}PrimeGlobale/Delete/${id}`)
    }
   
  
}
// 