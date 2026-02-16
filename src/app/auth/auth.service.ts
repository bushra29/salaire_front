import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http : HttpClient) { }



public setRoles(roles : any){
  localStorage.setItem('roles', JSON.stringify(roles))
}

public getRoles() : [] {
  return JSON.parse(localStorage.getItem("roles")!);
}

public setToken(jwtToken : string){
  localStorage.setItem('jwtToken', jwtToken)
}

public getToken() : string{
  return localStorage.getItem('jwtToken')!;
}

public clear(){
  localStorage.clear();
}

public isLoggedIn(){
  return this.getRoles() && this.getToken();
}

public setLockedState(state : any){
  localStorage.setItem('notLocked', state)
}

public getLockedState() : any{
  return localStorage.getItem('notLocked')!;
}

public setEnableState(state : any){
  localStorage.setItem('enable', state)
}

public getEnableState() : any{
  return localStorage.getItem('enable')
}


public me() : Observable<any>{
  return this.http.post<any>(environment.backendHost+"me", "")
}


public roleMatch(allawedRoles : string[]) : any{
  
  const userRoles = this.getRoles()
  
  if(userRoles != null && userRoles){
    for(let i = 0; i < userRoles.length; i ++){
      for (let j = 0; j < allawedRoles.length; j ++){
        if(userRoles[i]['name'] === allawedRoles[j]){  
         
          return true
        }
      }
    }
  }

}

/*public setIdSalle(idSalle : any) {
  localStorage.setItem('idSalle', idSalle)
}

public getIdSalle() : any{
  return localStorage.getItem('idSalle')
}


public setIdEns(idEns : any){
  localStorage.setItem('idEns', idEns)
}

public getIdEns() : any {
  return localStorage.getItem('idEns')
}*/





}
