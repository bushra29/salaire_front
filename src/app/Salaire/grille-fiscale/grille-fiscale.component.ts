import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { GrilleFiscaleModel } from './models/GrilleFiscale.model';
import { GrilleFiscaleService } from './services/GrilleFiscale.service';

@Component({
  selector: 'app-grille-fiscale',
  templateUrl: './grille-fiscale.component.html',
  styleUrls: ['./grille-fiscale.component.css']
})
export class GrilleFiscaleComponent implements OnInit {

  p:number=1;
  totalLength:any;
  grilleFiscale!: GrilleFiscaleModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newGrilleFiscaleFormGroup: FormGroup = new FormGroup({});
  constructor(private grilleFiscaleService: GrilleFiscaleService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) { }

  position!: string;
  displayResponsive!: boolean;

  public idGrilleFiscale= new FormControl();
  public borneInf = new FormControl();
  public borneSup = new FormControl();
  public taux = new FormControl();

  ngOnInit(): void {
    this.OnGetAllGrilleFiscale();
   
    
    this.newGrilleFiscaleFormGroup = this.fb.group({
      idGrilleFiscale:this.fb.control(null, Validators.required),
     borneInf: this.fb.control(null, Validators.required),
     borneSup: this.fb.control(null, Validators.required),
     taux: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newGrilleFiscaleFormGroup.setValue({
      idGrilleFiscale:null,
      borneInf:'',
      borneSup:'',
      taux:'',
    });
  }


  
  OnGetAllGrilleFiscale(){
    this.grilleFiscaleService.getAllGrilleFiscale().subscribe((data) => {this.grilleFiscale = data;
    this.totalLength=this.grilleFiscale.length;
    console.log("list")
  })
  }


  OnSaveGrilleFiscale() {
    this.submitted=true;
    let grilleFiscale: GrilleFiscaleModel[] = this.newGrilleFiscaleFormGroup.value;
    this.grilleFiscaleService.saveGrilleFiscale(this.newGrilleFiscaleFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Info ajoutée avec succès");
        this.OnGetAllGrilleFiscale();
        console.log("test")
          this.OnVide();
      });
  }

  OnDeleteGrilleFiscale(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette info?")) {
      this.grilleFiscaleService.deleteGrilleFiscale(id).subscribe(data=>{
        this.OnGetAllGrilleFiscale()
      })        
   

    }

  }

  OnEditGrilleFiscale(id:number){
    this.grilleFiscaleService.getIdGrilleFiscale(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newGrilleFiscaleFormGroup=new FormGroup({
          idGrilleFiscale :new FormControl(this.editdata.idGrilleFiscale),
          borneInf:new FormControl(this.editdata. borneInf),
          borneSup:new FormControl(this.editdata.borneSup),
          taux:new FormControl(this.editdata.taux),
        });
        
      }
    })
    
  }
  }


