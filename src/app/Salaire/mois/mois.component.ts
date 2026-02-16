import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { MoisModel } from './models/mois.model';
import { MoisService } from './services/mois.service';

@Component({
  selector: 'app-mois',
  templateUrl: './mois.component.html',
  styleUrls: ['./mois.component.css']
})
export class MoisComponent implements OnInit {

p:number=1;
  totalLength:any;
  mois!: MoisModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newMoisFormGroup: FormGroup = new FormGroup({});

  constructor(private moisService: MoisService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleMois = new FormControl();
 

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllMois();
   
    
    this.newMoisFormGroup = this.fb.group({
      libelleMois: this.fb.control(null, Validators.required),
      etat: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newMoisFormGroup.setValue({
      idMois:null,
      libelleMois:'',
  
    });
  }

 


  
  OnGetAllMois(){
    this.moisService.getAllMois().subscribe((data) => {this.mois = data;
    this.totalLength=this.mois.length;
    console.log("list")
  })
  }

  OnSaveMois() {
    this.submitted=true;

    let Mois: MoisModel[] = this.newMoisFormGroup.value;
    this.moisService.saveMois(this.newMoisFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Mois ajouté avec succès");
        this.OnGetAllMois();
          this.OnVide();
      });
  }

  OnDeleteMois(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce Mois?")) {
      this.moisService.deleteMois(id).subscribe(data=>{
        this.OnGetAllMois()
      })        
   

    }

  }

  OnSetMoisActive(id:number){
    this.moisService.activerMois(id).subscribe({
      next:(data)=>{
        this.toastr.success("Mois active changée","succès")
        this.OnGetAllMois()
      }
    })
   }

  OnEditMois(id:number){
    this.moisService.getIdMois(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newMoisFormGroup=new FormGroup({
          idMois :new FormControl(this.editdata.idMois),
          libelleMois:new FormControl(this.editdata.libelleMois),
        
        });
        
      }
    })
    
  }
}
  