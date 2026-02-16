import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { FonctionModel } from '../models/fonction.model';

@Injectable({
    providedIn: 'root'
  })
  export class FonctionService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllFonction():Observable<FonctionModel[]>{
      return this.httpClient.get<FonctionModel[]>(`${environment.backendHost}Fonction/List`)
    }
  
    public getIdFonction(id:number){
      return this.httpClient.get(`${environment.backendHost}Fonction/Find/${id}`)
    }
  
    public saveFonction(fonction:FonctionModel[]){
      return this.httpClient.post(`${environment.backendHost}Fonction/Save`,fonction,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteFonction(id:number){
      return this.httpClient.delete(`${environment.backendHost}Fonction/Delete/${id}`)
    }


  }