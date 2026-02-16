import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { NiveauModel } from '../models/niveau.model';




@Injectable({
    providedIn: 'root'
  })
  export class NiveauService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllNiveau():Observable<NiveauModel[]>{
      return this.httpClient.get<NiveauModel[]>(`${environment.backendHost}Niveau/List`)
    }
  
    public getIdNiveau(id:number){
      return this.httpClient.get(`${environment.backendHost}Niveau/Find/${id}`)
    }
  
    public saveNiveau(niveau:NiveauModel[]){
      return this.httpClient.post(`${environment.backendHost}Niveau/Save`,niveau,{observe:'response'})
        .pipe(map(data =>{}))
    }
    public genererCategorie(){
      return this.httpClient.get(`${environment.backendHost}Niveau/Generer`)
    }
  
  
    public deleteNiveau(id:number){
      return this.httpClient.delete(`${environment.backendHost}Niveau/Delete/${id}`)
    }
   
  
}
// 