import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { PrimeIModel } from '../models/primeI.model';




@Injectable({
    providedIn: 'root'
  })
  export class PrimeIService {
  
    constructor(private httpClient: HttpClient) { }
  
   /* public getAllPrimeI(id:number):Observable<PrimeIModel[]>{
      return this.httpClient.get<PrimeIModel[]>(`${environment.backendHost}PrimeIndividuelle/List/${id}`)
    }*/
    public getAllPrimeI():Observable<PrimeIModel[]>{
      return this.httpClient.get<PrimeIModel[]>(`${environment.backendHost}PrimeIndividuelle/List`)}
  
    public getIdPrimeI(id:number){
      return this.httpClient.get(`${environment.backendHost}PrimeIndividuelle/Find/${id}`)
    }
  
    public savePrimeI(primeIndividuelle:PrimeIModel[]){
      return this.httpClient.post(`${environment.backendHost}PrimeIndividuelle/Save`,primeIndividuelle,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deletePrimeI(id:number){
      return this.httpClient.delete(`${environment.backendHost}PrimeIndividuelle/Delete/${id}`)
    }
   
  
}
// 