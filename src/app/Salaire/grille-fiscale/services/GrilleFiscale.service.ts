import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { GrilleFiscaleModel } from '../models/GrilleFiscale.model';




@Injectable({
    providedIn: 'root'
  })
  export class GrilleFiscaleService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllGrilleFiscale():Observable<GrilleFiscaleModel[]>{
      return this.httpClient.get<GrilleFiscaleModel[]>(`${environment.backendHost}GrilleFiscale/List`)
    }
  
    public getIdGrilleFiscale(id:number){
      return this.httpClient.get(`${environment.backendHost}GrilleFiscale/Find/${id}`)
    }
  
    public saveGrilleFiscale(grilleFiscale:GrilleFiscaleModel[]){
      return this.httpClient.post(`${environment.backendHost}GrilleFiscale/Save`,grilleFiscale,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteGrilleFiscale(id:number){
      return this.httpClient.delete(`${environment.backendHost}GrilleFiscale/Delete/${id}`)
    }

    }
 