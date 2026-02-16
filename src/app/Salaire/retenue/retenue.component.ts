import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { RubriqueModel } from '../rubrique/models/rubrique.model';
import { RubriqueService } from '../rubrique/services/rubrique.service';
import { RetenueModel } from './models/retenue.model';
import { RetenueService } from './services/retenue.service';

@Component({
  selector: 'app-retenue',
  templateUrl: './retenue.component.html',
  styleUrls: ['./retenue.component.css']
})
export class RetenueComponent implements OnInit {
  ListRubrique!:RubriqueModel[];
  p:number=1;
  totalLength:any;
  editdata:any;
  submitted:boolean=false;
  retenue!:RetenueModel[];
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newRetenueFormGroup: FormGroup = new FormGroup({});

  constructor(private retenueService: RetenueService, private fb: FormBuilder, private router: Router,private toastr: ToastrService, private rubriqueService:RubriqueService  ) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllRetenue();
   
    
    this.newRetenueFormGroup = this.fb.group({
      idRetenue:this.fb.control(null, Validators.required),
      libelleRetenue:this.fb.control(null, Validators.required),
      tauxPatron: this.fb.control(null, Validators.required),
      tauxEmploy: this.fb.control(null, Validators.required),
      tauxFixe: this.fb.control(null, Validators.required),
    })
    this.rubriqueService.getAllRubrique().subscribe((data:any)=>{
      this.ListRubrique = data;
    })
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newRetenueFormGroup.setValue({
      idRetenue:null,
      libelleRetenue:'',
      tauxPatron:'',
      tauxEmploy:'',
      tauxFixe:'',
    });
  }

 


  
  OnGetAllRetenue(){
    this.retenueService.getAllRetenue().subscribe((data) => {this.retenue= data;
    this.totalLength=this.retenue.length;
    console.log("list")
  })
  }

  OnSaveRetenue() {
    this.submitted=true;
    let retenue: RetenueModel[] = this.newRetenueFormGroup.value;
    this.retenueService.saveRetenue(this.newRetenueFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Retenue ajouté avec succès");
        this.OnGetAllRetenue();
          console.log("test");
          this.OnVide();
      });
  }

  OnDeleteRetenue(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Année?")) {
      this.retenueService.deleteRetenue(id).subscribe(data=>{
        this.OnGetAllRetenue()
      })        
   

    }

  }

  OnEditRetenue(id:number){
    this.retenueService.getIdRetenue(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newRetenueFormGroup=new FormGroup({
          idRetenue :new FormControl(this.editdata.idRetenue),
          libelleRetenue:new FormControl(this.editdata.libelleRetenue),
          tauxPatron:new FormControl(this.editdata.tauxPatron),
          tauxEmploy:new FormControl(this.editdata.tauxEmploy),
          tauxFixe:new FormControl(this.editdata.tauxFixe),
        });
        
      }
    })
    
  }
}