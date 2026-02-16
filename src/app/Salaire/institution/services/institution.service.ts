import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { InstitutionModel } from '../models/institution.model';


@Injectable({
    providedIn: 'root'
  })
  export class InstitutionService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllInstitution():Observable<InstitutionModel[]>{
      return this.httpClient.get<InstitutionModel[]>(`${environment.backendHost}InstitutionFinanciere/List`)
    }
  
    public getIdInstitution(id:number){
      return this.httpClient.get(`${environment.backendHost}InstitutionFinanciere/Find/${id}`)
    }
  
    public saveInstitution(institution:InstitutionModel[]){
      return this.httpClient.post(`${environment.backendHost}InstitutionFinanciere/Save`,institution,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteInstitution(id:number){
      return this.httpClient.delete(`${environment.backendHost}InstitutionFinanciere/Delete/${id}`)
    }
   
  
}
// 