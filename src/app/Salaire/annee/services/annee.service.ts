import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { AnneeModel } from '../models/annee.model';



@Injectable({
    providedIn: 'root'
  })
  export class AnneeService {
  
    constructor(private httpClient: HttpClient) { }
  
    public getAllAnnee():Observable<AnneeModel[]>{
      return this.httpClient.get<AnneeModel[]>(`${environment.backendHost}Annee/List`)
    }
  
    public getIdAnnee(id:number){
      return this.httpClient.get(`${environment.backendHost}Annee/Find/${id}`)
    }
  
    public saveAnnee(annee:AnneeModel[]){
      return this.httpClient.post(`${environment.backendHost}Annee/Save`,annee,{observe:'response'})
        .pipe(map(data =>{}))
    }
  
    public deleteAnnee(id:number){
      return this.httpClient.delete(`${environment.backendHost}Annee/Delete/${id}`)
    }
   // public activerAnnee(id:number):Observable<AnneeModel[]>{
    //  return this.httpClient.get<AnneeModel[]>(environment.backendHost+"Annee/ActiverAnnee"+id)
      public activerAnnee(id:number){
      return this.httpClient.get(`${environment.backendHost}Annee/ActiverAnnee/${id}`)
    }
    }
   
 /* public rendreActive(id:number):Observable<AnneeModel[]>{
    return this.httpClient.get<AnneeModel[]>(environment.backendHost+"Annee/RendreActive"+id)}
  }*/
//
/**
 * ListEtat:[value:'etat', disabled:true}]
 * let input=this newAnneeFormGroup.get('ListEtat')
 * *ngIf input.disa */ 