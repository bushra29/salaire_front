import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment.prod";
import {map, Observable} from "rxjs";
import { MailModel } from '../models/MailModel';




@Injectable({
    providedIn: 'root'
  })
  export class MoisService {
  
    constructor(private httpClient: HttpClient) { }
  
   /* public sendMail(string email,string subject, string):Observable<MailModel[]>{
      return this.httpClient.get(`${environment.backendHost}SendMail`)
    } */
  
  
}
// 