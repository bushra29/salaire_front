import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { SensModel } from './models/sens.model';
import { SensService } from './services/sens.service';

@Component({
  selector: 'app-sens',
  templateUrl: './sens.component.html',
  styleUrls: ['./sens.component.css']
})
export class SensComponent implements OnInit {

  p:number=1;
  totalLength:any;
  sens!: SensModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newSensFormGroup: FormGroup = new FormGroup({});

  constructor(private sensService: SensService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleSens = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllSens();
   
    
    this.newSensFormGroup = this.fb.group({
      libelleSens: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newSensFormGroup.setValue({
      libelleSens:''
    });
  }

 


  
  OnGetAllSens(){
    this.sensService.getAllSens().subscribe((data) => {this.sens= data;
    this.totalLength=this.sens.length;
    console.log("list")
  })
  }

  OnSaveSens() {
    this.submitted=true;
    if(this.newSensFormGroup.invalid)return;
    let Sens: SensModel[] = this.newSensFormGroup.value;
    this.sensService.saveSens(this.newSensFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Sens ajouté avec succès");
        this.OnGetAllSens();
          this.newSensFormGroup.value.libelleSens='';
          this.OnVide();
      });
  }

  OnDeleteSens(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce Sens?")) {
      this.sensService.deleteSens(id).subscribe(data=>{
        this.OnGetAllSens()
      })        
   

    }

  }

  OnEditSens(id:number){
    this.sensService.getIdSens(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newSensFormGroup=new FormGroup({
          libelleSens:new FormControl(this.editdata.libelleSens)
        });
        
      }
    })
    
  }
}
  