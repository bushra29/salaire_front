import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PrimeGModel } from './models/primeG.model';
import { CategorieService } from '../categorie/services/categorie.service';
import { RubriqueService } from '../rubrique/services/rubrique.service';
import { PrimeGService } from './services/primeG.service';
import { CategorieModel } from '../categorie/models/categorie.models';
import { RubriqueModel } from '../rubrique/models/rubrique.model';


@Component({
  selector: 'app-prime-g',
  templateUrl: './prime-g.component.html',
  styleUrls: ['./prime-g.component.css']
})
export class PrimeGComponent implements OnInit {
  ListCategorie!:CategorieModel[];
  ListRubrique!:RubriqueModel[];
  p: number = 1;
  totalLength: any;
  primeGlobale!: PrimeGModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newPrimeGFormGroup: FormGroup = new FormGroup({});
  constructor(private primeGService: PrimeGService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private categorieService:CategorieService, private rubriqueService:RubriqueService  ) { }
  position!: string;
  displayResponsive!: boolean;

  public montant = new FormControl();
  public dateDebut = new FormControl();
  public dateFin = new FormControl();
  public libelleCateg = new FormControl();
  public libelleRubri=new FormControl();
  

  ngOnInit(): void {
    this.OnGetAllPrimeG();
    this.newPrimeGFormGroup = this.fb.group({
      montant: this.fb.control(null, Validators.required),
      dateDebut: this.fb.control(null, Validators.required),
      dateFin:this.fb.control(null, Validators.required),
      rubrique:this.fb.control(null, Validators.required),
      categorie:this.fb.control(null, Validators.required),


    })

    this.categorieService.getAllCategorie().subscribe((data:any)=>{
      this.ListCategorie = data;  
    })

    this.rubriqueService.getAllRubrique().subscribe((data:any)=>{
      this.ListRubrique = data;})
  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newPrimeGFormGroup.setValue({
      idPrimeG: null,
      montant:'',
      dateDebut:'',
      dateFin:'',
      categorie:'',
      rubrique:'',
    });
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllPrimeG() {
    this.primeGService.getAllPrimeG().subscribe((data) => {
      this.primeGlobale = data;
      this.totalLength = this.primeGlobale.length;
      console.log("list")
    })
  }


  OnSavePrimeG() {
    this.submitted = true;
    if (this.newPrimeGFormGroup.invalid) return;
    let primeGlobale: PrimeGModel[] = this.newPrimeGFormGroup.value;
    this.primeGService.savePrimeG(this.newPrimeGFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Prime Globale ajoutée avec succès");
        this.OnGetAllPrimeG();
        this.newPrimeGFormGroup.value.montant = '';
        this.newPrimeGFormGroup.value.dateDebut = '';
        this.newPrimeGFormGroup.value.dateFin = '';
        this.newPrimeGFormGroup.value.categorie.libelleCateg = '';
        this.newPrimeGFormGroup.value.rubrique.libelleRubri = '';
        this.OnVide();
      });
  }

  OnDeletePrimeG(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Prime Globale ?")) {
      this.primeGService.deletePrimeG(id).subscribe(data => {
        this.OnGetAllPrimeG()
      })
    }
  }

  OnEditPrimeG(id: number) {
    this.primeGService.getIdPrimeG(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newPrimeGFormGroup = new FormGroup({
          idPrimeG: new FormControl(this.editdata.idPrimeG),
          montant: new FormControl(this.editdata.montant),
          dateDebut : new FormControl(this.editdata.dateDebut),
          dateFin : new FormControl(this.editdata.dateFin),
          categorie:new FormControl(this.editdata.categorie.idCateg),
          rubrique:new FormControl(this.editdata.rubrique.idRubrique)
        });

      }
    })

  }

}

