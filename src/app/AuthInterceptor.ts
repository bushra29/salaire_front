import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { catchError, Observable, throwError } from "rxjs";
import { AuthService } from "./auth/auth.service";
@Injectable()
export class AuthInterceptor implements HttpInterceptor{

    constructor(private authService : AuthService, private router : Router, private toastr : ToastrService){

    }


    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        if(req.headers.get('No-Auth') === 'True'){
            return next.handle(req.clone());
        }


        const myToken = this.authService.getToken()


        req = req.clone({
            setHeaders : {
                Authorization : `Bearer ${myToken}`
            }
        })



        return next.handle(req).pipe(
            catchError(
                (err : HttpErrorResponse)=>{
                    console.log("err intercept http "+err.message)
                    console.log(err.status);
                    if(err.status == 401){
                        this.toastr.error("Votre compte est momentanément inactif, Veuillez contacter un admin pour l'activation", 'Echec')
                        this.router.navigate(['/login'])
                    }else {
                        if(err.status == 403){
                            this.router.navigate(['/forbiden'])
                        }
                    }
                    return throwError ("Something went wrong ");
                }
            )
        )
        
        
        //throw new Error('Method not implemented.');
    }

}