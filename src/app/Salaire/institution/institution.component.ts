import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { InstitutionModel } from './models/institution.model';
import { InstitutionService } from './services/institution.service';

@Component({
  selector: 'app-institution',
  templateUrl: './institution.component.html',
  styleUrls: ['./institution.component.css']
})
export class InstitutionComponent implements OnInit {

  p:number=1;
  totalLength:any;
  institution!: InstitutionModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newInstitutionFormGroup: FormGroup; /*= new FormGroup({
   

  });*/

  constructor(private institutionService: InstitutionService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {
    this.newInstitutionFormGroup=new FormGroup({
       nomInsti : new FormControl()
    })
  } //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  

 

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllInstitution();
   
    this.newInstitutionFormGroup = this.fb.group({
      nomInsti: this.fb.control(null, Validators.required)
    })
    
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newInstitutionFormGroup.setValue({
      nomInsti:''
    });
  }

 


  
  OnGetAllInstitution(){
    this.institutionService.getAllInstitution().subscribe((data) => {this.institution= data;
    this.totalLength=this.institution.length;
    console.log("list")
  })
  }

  OnSaveInstitution() {
    this.submitted=true;
    if(this.newInstitutionFormGroup.invalid)return;
    let institution: InstitutionModel[] = this.newInstitutionFormGroup.value;
    this.institutionService.saveInstitution(this.newInstitutionFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Institution ajouté avec succès");
        this.OnGetAllInstitution();
          this.newInstitutionFormGroup.value.nomInsti='';
          this.OnVide();
      });
  }

  OnDeleteInstitution(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce Institution?")) {
      this.institutionService.deleteInstitution(id).subscribe(data=>{
        this.OnGetAllInstitution()
      })        
   

    }

  }

  OnEditInstitution(id:number){
    this.institutionService.getIdInstitution(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newInstitutionFormGroup=new FormGroup({
          idInsti :new FormControl(this.editdata.idInsti),
          nomInsti:new FormControl(this.editdata.nomInsti)
        });
        
      }
    })
    
  }
}
  