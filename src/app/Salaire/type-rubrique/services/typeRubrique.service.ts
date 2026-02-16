import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { TypeRubriqueModel } from '../models/typeRubrique.model';



@Injectable({
    providedIn: 'root'
  })
  export class TypeRubriqueService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllTypeRubrique():Observable<TypeRubriqueModel[]>{
      return this.httpClient.get<TypeRubriqueModel[]>(`${environment.backendHost}TypeRubrique/List`)
    }
  
    public getIdTypeRubrique(id:number){
      return this.httpClient.get(`${environment.backendHost}TypeRubrique/Find/${id}`)
    }
  
    public saveTypeRubrique(typeRubrique:TypeRubriqueModel[]){
      return this.httpClient.post(`${environment.backendHost}TypeRubrique/Save`,typeRubrique,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteTypeRubrique(id:number){
      return this.httpClient.delete(`${environment.backendHost}TypeRubrique/Delete/${id}`)
    }
   
  
}
// 