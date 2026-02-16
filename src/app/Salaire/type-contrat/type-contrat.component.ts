import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { TypeContratModel } from './models/typeContrat.model';
import { TypeContratService } from './services/typeContrat.service';

@Component({
  selector: 'app-type-contrat',
  templateUrl: './type-contrat.component.html',
  styleUrls: ['./type-contrat.component.css']
})
export class TypeContratComponent implements OnInit {

  p:number=1;
  totalLength:any;
  typeContrat!: TypeContratModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newTypeContratFormGroup: FormGroup = new FormGroup({});

  constructor(private typeContratService: TypeContratService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleTypeContrat = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllTypeContrat();
   
    
    this.newTypeContratFormGroup = this.fb.group({
      libelleTypeC: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newTypeContratFormGroup.setValue({
      libelleTypeC:''
    });
  }

 


  
  OnGetAllTypeContrat(){
    this.typeContratService.getAllTypeContrat().subscribe((data) => {this.typeContrat= data;
    this.totalLength=this.typeContrat.length;
    console.log("list")
  })
  }

  OnSaveTypeContrat() {
    this.submitted=true;
    if(this.newTypeContratFormGroup.invalid)return;
    let TypeContrat: TypeContratModel[] = this.newTypeContratFormGroup.value;
    this.typeContratService.saveTypeContrat(this.newTypeContratFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("TypeContrat ajouté avec succès");
        this.OnGetAllTypeContrat();
          this.newTypeContratFormGroup.value.libelleTypeContrat='';
          this.OnVide();
      });
  }

  OnDeleteTypeContrat(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce TypeContrat?")) {
      this.typeContratService.deleteTypeContrat(id).subscribe(data=>{
        this.OnGetAllTypeContrat()
      })        
   

    }

  }

  OnEditTypeContrat(id:number){
    this.typeContratService.getIdTypeContrat(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newTypeContratFormGroup=new FormGroup({
          idTypeC :new FormControl(this.editdata.idTypeC),
          libelleTypeC:new FormControl(this.editdata.libelleTypeContrat)
        });
        
      }
    })
    
  }
}
  