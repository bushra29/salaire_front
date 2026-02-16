import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { TypeRubriqueModel } from './models/typeRubrique.model';
import { TypeRubriqueService } from './services/typeRubrique.service';

@Component({
  selector: 'app-type-rubrique',
  templateUrl: './type-rubrique.component.html',
  styleUrls: ['./type-rubrique.component.css']
})
export class TypeRubriqueComponent implements OnInit {

  p:number=1;
  totalLength:any;
  typeRubrique!: TypeRubriqueModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newTypeRubriqueFormGroup: FormGroup = new FormGroup({});

  constructor(private typeRubriqueService: TypeRubriqueService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleTypeR = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllTypeRubrique();
   
    
    this.newTypeRubriqueFormGroup = this.fb.group({
      libelleTypeR: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newTypeRubriqueFormGroup.setValue({
      libelleTypeR:''
    });
  }

 


  
  OnGetAllTypeRubrique(){
    this.typeRubriqueService.getAllTypeRubrique().subscribe((data) => {this.typeRubrique= data;
    this.totalLength=this.typeRubrique.length;
    console.log("list")
  })
  }

  OnSaveTypeRubrique() {
    this.submitted=true;
    if(this.newTypeRubriqueFormGroup.invalid)return;
    let TypeRubrique: TypeRubriqueModel[] = this.newTypeRubriqueFormGroup.value;
    this.typeRubriqueService.saveTypeRubrique(this.newTypeRubriqueFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("TypeRubrique ajouté avec succès");
        this.OnGetAllTypeRubrique();
          this.newTypeRubriqueFormGroup.value.libelleTypeR='';
          this.OnVide();
      });
  }

  OnDeleteTypeRubrique(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce TypeRubrique?")) {
      this.typeRubriqueService.deleteTypeRubrique(id).subscribe(data=>{
        this.OnGetAllTypeRubrique()
      })        
   

    }

  }

  OnEditTypeRubrique(id:number){
    this.typeRubriqueService.getIdTypeRubrique(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newTypeRubriqueFormGroup=new FormGroup({
          idTypeR :new FormControl(this.editdata.idTypeR),
          libelleTypeR:new FormControl(this.editdata.libelleTypeR)
        });
        
      }
    })
    
  }
}
  