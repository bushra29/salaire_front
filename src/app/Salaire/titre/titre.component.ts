import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { TitreModel } from './models/titre.model';
import { TitreService } from './services/titre.service';

@Component({
  selector: 'app-titre',
  templateUrl: './titre.component.html',
  styleUrls: ['./titre.component.css']
})
export class TitreComponent implements OnInit {

  p:number=1;
  totalLength:any;
  titre!: TitreModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newTitreFormGroup: FormGroup = new FormGroup({});

  constructor(private titreService: TitreService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public libelleTitre = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllTitre();
   
    
    this.newTitreFormGroup = this.fb.group({
      libelleTitre: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newTitreFormGroup.setValue({
      libelleTitre:''
    });
    this.newTitreFormGroup.reset();
  }

 


  
  OnGetAllTitre(){
    this.titreService.getAllTitre().subscribe((data) => {this.titre= data;
    this.totalLength=this.titre.length;
    console.log("list")
  })
  }

  OnSaveTitre() {
    this.submitted=true;
    if(this.newTitreFormGroup.invalid)return;
    let titre: TitreModel[] = this.newTitreFormGroup.value;
    this.titreService.saveTitre(this.newTitreFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Titre ajouté avec succès");
        this.OnGetAllTitre();
          this.newTitreFormGroup.value.libelleTitre='';
          this.OnVide();
      });
  }

  OnDeleteTitre(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce titre?")) {
      this.titreService.deleteTitre(id).subscribe(data=>{
        this.OnGetAllTitre()
      })        
   

    }

  }

  OnEditTitre(id:number){
    this.titreService.getIdTitre(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newTitreFormGroup=new FormGroup({
          idTitre :new FormControl(this.editdata.idTitre),
          libelleTitre:new FormControl(this.editdata.libelleTitre)
        });
        
      }
    })
    
  }
}
  