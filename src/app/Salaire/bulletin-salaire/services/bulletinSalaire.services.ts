import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { environment } from "src/environments/environment.prod";
import { BulletinSalaireModel } from "../models/bulletinSalaire.models";


@Injectable({
    providedIn: 'root'
  })
  export class BulletinSalaireService {
  
    constructor(private httpClient: HttpClient) { }

    public getAllBulletinSalaire():Observable<BulletinSalaireModel[]>{
      return this.httpClient.get<BulletinSalaireModel[]>(`${environment.backendHost}BulletinSalaire/List`)
    }
  
    public getIdBulletinSalaire(id:number){
      return this.httpClient.get(`${environment.backendHost}BulletinSalaire/Find/${id}`)
    }
  
   /* public saveBulletinSalaire(bulletinSalaire:BulletinSalaireModel[]){
      return this.httpClient.post(`${environment.backendHost}BulletinSalaire/Save`,bulletinSalaire,{observe:'response'})
        .pipe(map(data =>{}))
    }*/
  
    public saveBulletinSalaire(){
      return this.httpClient.get(`${environment.backendHost}BulletinSalaire/Save`)
        
    }
    
    public deleteBulletinSalaire(id:number){
      return this.httpClient.delete(`${environment.backendHost}BulletinSalaire/Delete/${id}`)
    }


      public activerBulletinSalaire(id:number){
        return this.httpClient.get(`${environment.backendHost}BulletinSalaire/ActiverBulletinSalaire/${id}`)
      }

      public traiterSalaire(id:number){
         return this.httpClient.get(`${environment.backendHost}GrilleSalariale/Traiter/${id}`)
      }

      public imprimerBulletin(id:number){
        return this.httpClient.get(`${environment.backendHost}etat/Imprimer/${id}`)
      }
    }
  



