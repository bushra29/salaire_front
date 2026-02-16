import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { AnneeService } from './services/annee.service';
import { AnneeModel } from './models/annee.model';

@Component({
  selector: 'app-annee',
  templateUrl: './annee.component.html',
  styleUrls: ['./annee.component.css']
})
export class AnneeComponent implements OnInit {

  p:number=1;
  totalLength:any;
  annee!: AnneeModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newAnneeFormGroup: FormGroup = new FormGroup({});

  constructor(private anneeService: AnneeService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public idAnnee= new FormControl();
  public libelleAnnee = new FormControl();


  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllAnnee();
   
    
    this.newAnneeFormGroup = this.fb.group({
      idAnnee:this.fb.control(null, Validators.required),
      libelleAnnee: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newAnneeFormGroup.setValue({
      idAnnee:null,
      libelleAnnee:'',
    });
  }

 OnSetAnneeActive(id:number){
  this.anneeService.activerAnnee(id).subscribe({
    next:(data)=>{
      this.toastr.success("Année active changée","succès")
      this.OnGetAllAnnee()
    }
  })
 }


  
  OnGetAllAnnee(){
    this.anneeService.getAllAnnee().subscribe((data) => {this.annee = data;
    this.totalLength=this.annee.length;
    console.log("list")
  })
  }


  OnSaveAnnee() {
    this.submitted=true;
    let annee: AnneeModel[] = this.newAnneeFormGroup.value;
    this.anneeService.saveAnnee(this.newAnneeFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Annee ajouté avec succès");
        this.OnGetAllAnnee();
        console.log("test")
          this.OnVide();
      });
  }

  OnDeleteAnnee(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Année?")) {
      this.anneeService.deleteAnnee(id).subscribe(data=>{
        this.OnGetAllAnnee()
      })        
   

    }

  }

  OnEditAnnee(id:number){
    this.anneeService.getIdAnnee(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newAnneeFormGroup=new FormGroup({
          idAnnee :new FormControl(this.editdata.idAnnee),
          libelleAnnee:new FormControl(this.editdata.libelleAnnee),
        });
        
      }
    })
    
  }
}
