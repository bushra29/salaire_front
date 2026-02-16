import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { PorteeModel } from './models/portee.models';
import { PorteeService } from './services/service.model';

@Component({
  selector: 'app-portee',
  templateUrl: './portee.component.html',
  styleUrls: ['./portee.component.css']
})
export class PorteeComponent implements OnInit {

  p:number=1;
  totalLength:any;
  portee!: PorteeModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newPorteeFormGroup: FormGroup = new FormGroup({});

  constructor(private porteeService: PorteeService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libellePortee = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllPortee();
   
    
    this.newPorteeFormGroup = this.fb.group({
      libellePortee: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newPorteeFormGroup.setValue({
      libellePortee:''
    });
  }

 


  
  OnGetAllPortee(){
    this.porteeService.getAllPortee().subscribe((data) => {this.portee= data;
    this.totalLength=this.portee.length;
    console.log("list")
  })
  }

  OnSavePortee() {
    this.submitted=true;
    if(this.newPorteeFormGroup.invalid)return;
    let portee: PorteeModel[] = this.newPorteeFormGroup.value;
    this.porteeService.savePortee(this.newPorteeFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Portée ajoutée avec succès");
        this.OnGetAllPortee();
          this.newPorteeFormGroup.value.libellePortee='';
          this.OnVide();
      });
  }

  OnDeletePortee(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce Portee?")) {
      this.porteeService.deletePortee(id).subscribe(data=>{
        this.OnGetAllPortee()
      })        
   

    }

  }

  OnEditPortee(id:number){
    this.porteeService.getIdPortee(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newPorteeFormGroup=new FormGroup({
          idPortee :new FormControl(this.editdata.idPortee),
          libellePortee:new FormControl(this.editdata.libellePortee)
        });
        
      }
    })
    
  }
}
  