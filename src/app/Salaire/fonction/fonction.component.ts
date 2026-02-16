import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { FonctionModel } from './models/fonction.model';
import { FonctionService } from './services/fonction.service';

@Component({
  selector: 'app-fonction',
  templateUrl: './fonction.component.html',
  styleUrls: ['./fonction.component.css']
})
export class FonctionComponent implements OnInit {


  p:number=1;
  totalLength:any;
  fonction!: FonctionModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newFonctionFormGroup: FormGroup = new FormGroup({});

  constructor(private fonctionService: FonctionService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;
  public libelleFonct = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllFonction();
   
    
    this.newFonctionFormGroup = this.fb.group({
      libelleFonct:this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newFonctionFormGroup.setValue({
      idFonct:null,
      libelleFonct:''
    });
  }

 


  
  OnGetAllFonction(){
    this.fonctionService.getAllFonction().subscribe((data) => {this.fonction = data;
    this.totalLength=this.fonction.length;
    console.log("list")
  })
  }

  OnSaveFonction() {
    this.submitted=true;
    if(this.newFonctionFormGroup.invalid)return;
    let fonction: FonctionModel[] = this.newFonctionFormGroup.value;
    this.fonctionService.saveFonction(this.newFonctionFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Fonction ajoutée avec succès");
        this.OnGetAllFonction();
          this.newFonctionFormGroup.value.libelleFonct='';
          this.OnVide();
      });
  }

  OnDeleteFonction(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette fonction?")) {
      this.fonctionService.deleteFonction(id).subscribe(data=>{
        this.OnGetAllFonction()
      })        
   

    }

  }

  OnEditFonction(id:number){
    this.fonctionService.getIdFonction(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newFonctionFormGroup=new FormGroup({
          idFonct :new FormControl(this.editdata.idFonct),
          libelleFonct:new FormControl(this.editdata.libelleFonct),
        });
        
      }
    })
  }
}
    

  
