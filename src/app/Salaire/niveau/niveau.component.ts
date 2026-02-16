import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { CategorieModel } from '../categorie/models/categorie.models';
import { CategorieService } from '../categorie/services/categorie.service';
import { NiveauModel } from './models/niveau.model';
import { NiveauService } from './services/niveau.service';

@Component({
  selector: 'app-niveau',
  templateUrl: './niveau.component.html',
  styleUrls: ['./niveau.component.css']
})
export class NiveauComponent implements OnInit {

  idRecup:number=1;
  p:number=1;
  totalLength:any;
  niveau!: NiveauModel[];
  categorie!:CategorieModel[];
  editdata:any;
  submitted:boolean=false;
 
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newNiveauFormGroup: FormGroup = new FormGroup({});
  public newCategorieFormGroup: FormGroup = new FormGroup({});

  constructor(private niveauService: NiveauService, private fb: FormBuilder, private router: Router,private toastr: ToastrService, private categorieService:CategorieService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleNiveau = new FormControl();
  public rang = new FormControl();
  public  nbreCateg = new FormControl();



  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllNiveau();
   
    
    this.newNiveauFormGroup = this.fb.group({
      rang: this.fb.control(null, Validators.required),
      libelleNiveau: this.fb.control(null, Validators.required),
      nbreCateg: this.fb.control(null, Validators.required),
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newNiveauFormGroup.setValue({
      idNiveau:null,
      libelleNiveau:'',
      nbreCateg:'',
      rang:''
    });
  }



  
  OnGetAllNiveau(){
    this.niveauService.getAllNiveau().subscribe((data) => {this.niveau = data;
    this.totalLength=this.niveau.length;
    console.log("list")
  })
  }

  OnGetAllCategorie() {
    this.categorieService.getAllCategorie().subscribe((data) => {
      this.categorie = data;
      this.totalLength = this.categorie.length;
      console.log("list")
    })
  }

  OnSaveNiveau() {
    this.submitted=true;
    let niveau: NiveauModel[]= this.newNiveauFormGroup.value;
    this.niveauService.saveNiveau(this.newNiveauFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Niveau ajouté avec succès");
        this.OnGetAllNiveau();
          this.OnVide();

      });
  }
  /** OnSaveAgent() {
   
    this.submitted = true;

    let agent: AgentModel[] = this.newAgentFormGroup.value;
    this.agentService.saveAgent(this.newAgentFormGroup.value).subscribe(
      data => {
         this.toastr.success("Agent ajouté avec succès");
        this.OnGetAllAgent();
        console.log("test")
        this.OnVide();
      //essaye de comparer cet componenrs au components de agent
        
      });
    
  } */

  OnGenererCategorie(){
   let niveau: NiveauModel[] = this.newNiveauFormGroup.value;
    //let categorie:CategorieModel[]=this.newCategorieFormGroup.value;
    this.niveauService.genererCategorie().subscribe(
      (data) => {
        this.toastr.success("Categories générées avec succès");
        this.OnGetAllCategorie()
  });
}

  OnDeleteNiveau(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce niveau?")) {
      this.niveauService.deleteNiveau(id).subscribe(data=>{
        this.OnGetAllNiveau()
      })        
   

    }
  }

 // OnRecupId()
 /* {
    let niveau:NiveauModel[]= this.newNiveauFormGroup.value;
    for(let i=0;i<niveau.length;i++)
    {
     this.idRecup=this.
    }*/
   
 // }

  OnEditNiveau(id:number){
    this.niveauService.getIdNiveau(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newNiveauFormGroup=new FormGroup({
          idNiveau :new FormControl(this.editdata.idNiveau),
          libelleNiveau:new FormControl(this.editdata.libelleNiveau),
          rang:new FormControl(this.editdata.rang),
          nbreCateg:new FormControl(this.editdata.nbreCateg),
        });
        
      }
    })
    
  }
}
