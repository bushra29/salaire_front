import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategorieModel } from './models/categorie.models';
import { CategorieService } from './services/categorie.service';
import { NiveauService } from '../niveau/services/niveau.service';
import { NiveauModel } from '../niveau/models/niveau.model';
import { EchelonService } from '../echelon/services/echelon.service';
import { EchelonModel } from '../echelon/models/echelon.model';

@Component({
  selector: 'app-categorie',
  templateUrl: './categorie.component.html',
  styleUrls: ['./categorie.component.css']
})
export class CategorieComponent implements OnInit {
  ListNiveau!:NiveauModel[];
  p: number = 1;
  totalLength: any;
  categorie!: CategorieModel[];
  echelon!:EchelonModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newCategorieFormGroup: FormGroup = new FormGroup({});
  constructor(private categorieService: CategorieService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private niveauService:NiveauService, private echelonService:EchelonService ) { }
  position!: string;
  displayResponsive!: boolean;
  

  ngOnInit(): void {
    this.OnGetAllCategorie();
    this.newCategorieFormGroup = this.fb.group({
      idCateg:this.fb.control(null, Validators.required),
      libelleCateg: this.fb.control(null, Validators.required),
      nbreEchellon: this.fb.control(null, Validators.required),
      niveau: this.fb.control(null, Validators.required),
      rang:this.fb.control('')
    


    })

    this.niveauService.getAllNiveau().subscribe((data:any)=>{
      this.ListNiveau = data;  
    })

  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newCategorieFormGroup.setValue({
      idCateg: null,
      libelleCateg: '',
      nbreEchellon:'',
      niveau:'',
      rang:''
    });
    this.newCategorieFormGroup.reset;
    console.log("Vide***************")
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllCategorie() {
    this.categorieService.getAllCategorie().subscribe((data) => {
      this.categorie = data;
      this.totalLength = this.categorie.length;
      console.log("list");
      this.OnVide();
    })
  }

  OnGetAllEchelon() {
    this.echelonService.getAllEchelon().subscribe((data) => {
      this.echelon = data;
      this.totalLength = this.echelon.length;
      console.log("list")
    })
  }

  /*OnGenererEchelon(){
    let categorie: CategorieModel[] = this.newCategorieFormGroup.value;
     //let categorie:CategorieModel[]=this.newCategorieFormGroup.value;
     this.categorieService.genererEchelon().subscribe(
       (data) => {
         alert("Echelon généré avec succès");
         this.OnGetAllEchelon()
   });
 }*/

  OnSaveCategorie() {
    this.submitted = true;
    let categorie: CategorieModel[] = this.newCategorieFormGroup.value;
    this.categorieService.saveCategorie(this.newCategorieFormGroup.value).subscribe(
       data => {
        this.toastr.success("Categorie ajoutée avec succès");
        this.OnGetAllCategorie();
        this.OnVide();
      });
  }

  OnDeleteCategorie(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Categorie ?")) {
      this.categorieService.deleteCategorie(id).subscribe(data => {
        this.OnGetAllCategorie()
      })
    }
  }

  OnEditCategorie(id: number) {
    this.categorieService.getIdCategorie(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newCategorieFormGroup = new FormGroup({
          idCateg: new FormControl(this.editdata.idCateg),
          niveau:new FormControl(this.editdata.niveau.idNiveau),
          libelleCateg: new FormControl(this.editdata.libelleCateg),
          nbreEchellon : new FormControl(this.editdata.nbreEchellon),
          rang: new FormControl(this.editdata.rang),
        });

      }
    })

  }

  
 OnGenererEchelon(){
    this.categorieService.genererEchelon().subscribe(data=>{
      
      let categorie: CategorieModel[] = this.newCategorieFormGroup.value;
      this.categorieService.genererEchelon().subscribe(
        (data) => {
          this.toastr.success("Echelons générés avec succès");
          this.OnGetAllEchelon();
        });

      

    })
  }

}

