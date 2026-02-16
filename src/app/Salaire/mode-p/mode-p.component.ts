import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { ModePModel } from './models/modeP.model';
import { ModePService } from './services/modeP.service';

@Component({
  selector: 'app-mode-p',
  templateUrl: './mode-p.component.html',
  styleUrls: ['./mode-p.component.css']
})
export class ModePComponent implements OnInit {

  p:number=1;
  totalLength:any;
  modeP!: ModePModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newModePFormGroup: FormGroup = new FormGroup({});

  constructor(private modePService: ModePService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleModeP = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllModeP();
   
    
    this.newModePFormGroup = this.fb.group({
      libelleModeP: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newModePFormGroup.setValue({
      idModeP:null,
      libelleModeP:''
    });
  }

 


  
  OnGetAllModeP(){
    this.modePService.getAllModeP().subscribe((data) => {this.modeP= data;
    this.totalLength=this.modeP.length;
    console.log("list")
  })
  }

  OnSaveModeP() {
    this.submitted=true;
    if(this.newModePFormGroup.invalid)return;
    let modeP: ModePModel[] = this.newModePFormGroup.value;
    this.modePService.saveModeP(this.newModePFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Mode de paiement ajouté avec succès");
        this.OnGetAllModeP();
          this.newModePFormGroup.value.libelleModeP='';
          this.OnVide();
      });
  }

  OnDeleteModeP(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce mode de paiement?")) {
      this.modePService.deleteModeP(id).subscribe(data=>{
        this.OnGetAllModeP()
      })        
   

    }

  }

  OnEditModeP(id:number){
    this.modePService.getIdModeP(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newModePFormGroup=new FormGroup({
          idModeP:new FormControl(this.editdata.idModeP),
          libelleModeP:new FormControl(this.editdata.libelleModeP)
        });
        
      }
    })
    
  }
}
  

