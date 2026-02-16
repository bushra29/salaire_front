import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { TypeContratModel } from '../models/typeContrat.model';

@Injectable({
    providedIn: 'root'
  })
  export class TypeContratService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllTypeContrat():Observable<TypeContratModel[]>{
      return this.httpClient.get<TypeContratModel[]>(`${environment.backendHost}TypeContrat/List`)
    }
  
    public getIdTypeContrat(id:number){
      return this.httpClient.get(`${environment.backendHost}TypeContrat/Find/${id}`)
    }
  
    public saveTypeContrat(typeContrat:TypeContratModel[]){
      return this.httpClient.post(`${environment.backendHost}TypeContrat/Save`,typeContrat,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteTypeContrat(id:number){
      return this.httpClient.delete(`${environment.backendHost}TypeContrat/Delete/${id}`)
    }
   
  
}
// 