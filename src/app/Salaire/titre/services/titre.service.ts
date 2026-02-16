import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { TitreModel } from '../models/titre.model';


@Injectable({
    providedIn: 'root'
  })
  export class TitreService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllTitre():Observable<TitreModel[]>{
      return this.httpClient.get<TitreModel[]>(`${environment.backendHost}Titre/List`)
    }
  
    public getIdTitre(id:number){
      return this.httpClient.get(`${environment.backendHost}Titre/Find/${id}`)
    }
  
    public saveTitre(titre:TitreModel[]){
      return this.httpClient.post(`${environment.backendHost}Titre/Save`,titre,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteTitre(id:number){
      return this.httpClient.delete(`${environment.backendHost}Titre/Delete/${id}`)
    }
   
  
}
// 