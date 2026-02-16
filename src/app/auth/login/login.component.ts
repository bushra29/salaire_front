import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../auth.service';
import { LoginService } from './login.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginFormGroup! : FormGroup

  constructor(private fb : FormBuilder, private loginService : LoginService, private router : Router, private toastr : ToastrService,
              private authService : AuthService) { }

  ngOnInit(): void {

    this.loginFormGroup = this.fb.group({
      username : this.fb.control(null),
      password : this.fb.control(null)
    })

  }


  validateLogniForm(){

    this.loginService.authentificateUser(this.loginFormGroup.value).subscribe({
      next : (data)=>{
        console.log(data);
        this.authService.setToken(data.access_token)
        this.authService.me().subscribe({
          next : (response)=>{
            this.authService.setRoles(response.data[0].roles)
            this.authService.setEnableState(response.data[0].enable)
            this.authService.setLockedState(response.data[0].notLocked)
            //alert(JSON.stringify(response.data["username"]))
            this.toastr.success("Connexion établie", 'Succès')
            if(this.authService.roleMatch(['ROLE_ADMIN'])){
              this.router.navigate(['/home'])
            }
            if(this.authService.roleMatch(['ROLE_USER'])){
              this.router.navigate(['/home'])
            }
            if(this.authService.roleMatch(['ROLE_USER2'])){
              this.router.navigate(['/home'])
            }
              
            
          }, error : (err)=>{
            console.log("Internal server error")
          }
        })
        
      }, error : (err)=>{
        if(err.status == 401){
          //alert("error connexion "+err.message)
          this.toastr.error("Votre compte est momentanément inactif, Veuillez contacter un admin pour l'activation", 'Echec')
        }else{
          //alert("error connexion "+err.message)
          this.toastr.error("Les données saisies sont incorrectes", 'Echec')
        }
        
      }
    })
  }

}