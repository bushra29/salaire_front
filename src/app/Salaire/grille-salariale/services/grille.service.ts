import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { GrilleSalarialeModel } from '../models/grille.model';



@Injectable({
    providedIn: 'root'
  })
  export class GrilleSalarialeService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllGrilleSalariale():Observable<GrilleSalarialeModel[]>{
      return this.httpClient.get<GrilleSalarialeModel[]>(`${environment.backendHost}GrilleSalariale/List`)
    }
  
    public getIdGrilleSalariale(id:number){
      return this.httpClient.get(`${environment.backendHost}GrilleSalariale/Find/${id}`)
    }
  
    public saveGrilleSalariale(grilleSalariale:GrilleSalarialeModel[]){
      return this.httpClient.post(`${environment.backendHost}GrilleSalariale/Save`,grilleSalariale,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteGrilleSalariale(id:number){
      return this.httpClient.delete(`${environment.backendHost}GrilleSalariale/Delete/${id}`)
    }
    public traiterSalaire(id:number){
      return this.httpClient.get(`${environment.backendHost}GrilleSalariale/Traiter/${id}`)
   }
    }
 