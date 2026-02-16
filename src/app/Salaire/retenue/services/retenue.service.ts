import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { RetenueModel } from '../models/retenue.model';


@Injectable({
    providedIn: 'root'
  })
  export class RetenueService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllRetenue():Observable<RetenueModel[]>{
      return this.httpClient.get<RetenueModel[]>(`${environment.backendHost}Retenue/List`)
    }
  
    public getIdRetenue(id:number){
      return this.httpClient.get(`${environment.backendHost}Retenue/Find/${id}`)
    }
  
    public saveRetenue(retenue:RetenueModel[]){
      return this.httpClient.post(`${environment.backendHost}Retenue/Save`,retenue,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteRetenue(id:number){
      return this.httpClient.delete(`${environment.backendHost}Retenue/Delete/${id}`)
    }
   
  
}
// 