import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { CategorieModel } from '../models/categorie.models';





@Injectable({
    providedIn: 'root'
  })
  export class CategorieService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllCategorie():Observable<CategorieModel[]>{
      return this.httpClient.get<CategorieModel[]>(`${environment.backendHost}Categorie/List`)
    }
  
    public getIdCategorie(id:number){
      return this.httpClient.get(`${environment.backendHost}Categorie/Find/${id}`)
    }

    public genererEchelon(){
      return this.httpClient.get(`${environment.backendHost}Categorie/Generer`)
    }
  
    public saveCategorie(categorie:CategorieModel[]){
      return this.httpClient.post(`${environment.backendHost}Categorie/Save`,categorie,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteCategorie(id:number){
      return this.httpClient.delete(`${environment.backendHost}Categorie/Delete/${id}`)
    }
   
  
}
// 