import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { SituationMModel } from './models/situationM.model';
import { SituationMService } from './services/situationM.service';

@Component({
  selector: 'app-situation-m',
  templateUrl: './situation-m.component.html',
  styleUrls: ['./situation-m.component.css']
})
export class SituationMComponent implements OnInit {

  p:number=1;
  totalLength:any;
  situationM!: SituationMModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newSituationMFormGroup: FormGroup = new FormGroup({});

  constructor(private situationMService: SituationMService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleSitMat = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllSituationM();
   
    
    this.newSituationMFormGroup = this.fb.group({
      libelleSitMat: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newSituationMFormGroup.setValue({
      libelleSitMat:''
    });
  }

 


  
  OnGetAllSituationM(){
    this.situationMService.getAllSituationM().subscribe((data) => {this.situationM= data;
    this.totalLength=this.situationM.length;
    console.log("list")
  })
  }

  OnSaveSituationM() {
    this.submitted=true;
    if(this.newSituationMFormGroup.invalid)return;
    let situationM: SituationMModel[] = this.newSituationMFormGroup.value;
    this.situationMService.saveSituationM(this.newSituationMFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("SituationM ajouté avec succès");
        this.OnGetAllSituationM();
          this.newSituationMFormGroup.value.libelleSitMat='';
          this.OnVide();
      });
  }

  OnDeleteSituationM(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Situation Matrimoniale?")) {
      this.situationMService.deleteSituationM(id).subscribe(data=>{
        this.OnGetAllSituationM()
      })        
   

    }

  }

  OnEditSituationM(id:number){
    this.situationMService.getIdSituationM(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newSituationMFormGroup=new FormGroup({
          idSitMat :new FormControl(this.editdata.idSitMat),
          libelleSitMat:new FormControl(this.editdata.libelleSitMat)
        });
        
      }
    })
    
  }
}
  

