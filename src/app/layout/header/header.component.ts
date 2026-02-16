import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
//import { UserAuthService } from 'src/app/JWT/_services/user-auth.service';
//import { UserService } from 'src/app/JWT/_services/user.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

constructor(private authService:AuthService, private router:Router,
){}
  //constructor(private router:Router){}

  ngOnInit(): void {
  }

 /*public isLoggedIn(){
    return this.userAuthService.isLoggedIn();
  }

  public logout(){
    this.userAuthService.clear();
    this.router.navigate(['/home']);

  }*/

  
  public logOut(){
    //alert("before clear")
    this.authService.clear()
    this.router.navigate(['auth/login'])
  }
}
