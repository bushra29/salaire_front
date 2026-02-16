import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { MoisModel } from '../models/mois.model';



@Injectable({
    providedIn: 'root'
  })
  export class MoisService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllMois():Observable<MoisModel[]>{
      return this.httpClient.get<MoisModel[]>(`${environment.backendHost}Mois/List`)
    }
  
    public getIdMois(id:number){
      return this.httpClient.get(`${environment.backendHost}Mois/Find/${id}`)
    }
  
    public saveMois(mois:MoisModel[]){
      return this.httpClient.post(`${environment.backendHost}Mois/Save`,mois,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteMois(id:number){
      return this.httpClient.delete(`${environment.backendHost}Mois/Delete/${id}`)
    }
    public activerMois(id:number){
      return this.httpClient.get(`${environment.backendHost}Mois/ActiverMois/${id}`)
    }
  
}
// 