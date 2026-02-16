import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { AuthService } from '../auth.service';
import { Account } from './login.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  requestHeader = new HttpHeaders(
    { "No-Auth" : "True"}
  );

  constructor(private http : HttpClient, private authServce : AuthService, private router : Router) { }

  public authentificateUser(account : Account) : Observable<any>{
    return this.http.post<any>(environment.backendHost+"login", account, {headers : this.requestHeader})
  }


  public logOut(){
    this.authServce.clear()
    this.router.navigate(['/login'])
  }

  public isLoggedIn(){
    return this.authServce.isLoggedIn()
  }
}