import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PrimeIModel } from './models/primeI.model';
import { RubriqueService } from '../rubrique/services/rubrique.service';
import { ContratService } from '../contrat/services/contrat.service';
import { PrimeIService } from './services/prime-i.service';
import { ContratModel } from '../contrat/models/contrat.model';
import { RubriqueModel } from '../rubrique/models/rubrique.model';

@Component({
  selector: 'app-prime-i',
  templateUrl: './prime-i.component.html',
  styleUrls: ['./prime-i.component.css']
})
export class PrimeIComponent implements OnInit {
  ListContrat!:ContratModel[];
  ListRubrique!:RubriqueModel[];
  p: number = 1;
  totalLength: any;
  primeIndividuelle!: PrimeIModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newPrimeIFormGroup: FormGroup = new FormGroup({});
  constructor(private primeIService: PrimeIService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private contratService:ContratService, private rubriqueService:RubriqueService  ) { }
  position!: string;
  displayResponsive!: boolean;

  public montant = new FormControl();
  public dateDebut = new FormControl();
  public dateFin = new FormControl();
  public contrat = new FormControl();
  public rubrique = new FormControl();
  

  ngOnInit(): void {
    ////this.OnGetAllPrimeI(id);
    this.OnGetAllPrimeI()
    this.newPrimeIFormGroup = this.fb.group({
      montant: this.fb.control(null, Validators.required),
      dateDebut: this.fb.control(null, Validators.required),
      dateFin:this.fb.control(null, Validators.required),
      contrat:this.fb.control(null, Validators.required),
      rubrique:this.fb.control(null, Validators.required),


    })

    this.contratService.getAllContrat().subscribe((data:any)=>{
      this.ListContrat = data;  
    })

    this.rubriqueService.getAllRubrique().subscribe((data:any)=>{
      this.ListRubrique = data;})
  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newPrimeIFormGroup.setValue({
      idPrimeI: null,
      montant:'',
      dateDebut:'',
      dateFin:'',
      contrat:'',
      rubrique:'',
    });
    this.newPrimeIFormGroup.reset;
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  //OnGetAllPrimeI(id:number) {
    OnGetAllPrimeI() {
    //this.primeIService.getAllPrimeI(id).subscribe((data) => {
      this.primeIService.getAllPrimeI().subscribe((data) => {
      this.primeIndividuelle = data;
      this.totalLength = this.primeIndividuelle.length;
      console.log("list")
    })
  }


  OnSavePrimeI() {
    this.submitted = true;
    let primeIndividuelle: PrimeIModel[] = this.newPrimeIFormGroup.value;
    this.primeIService.savePrimeI(this.newPrimeIFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("PrimeI ajouté avec succès");
        //this.OnGetAllPrimeI(contrat.idContrat);
        this.OnGetAllPrimeI()
        this.OnVide();
      });
  }

  OnDeletePrimeI(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette PrimeI ?")) {
      this.primeIService.deletePrimeI(id).subscribe(data => {
       // this.OnGetAllPrimeI(id)
       this.OnGetAllPrimeI()
      })
    }
  }

  OnEditPrimeI(id: number) {
    this.primeIService.getIdPrimeI(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newPrimeIFormGroup = new FormGroup({
          idPrimeI: new FormControl(this.editdata.idPrimeI),
          montant: new FormControl(this.editdata.montant),
          dateDebut : new FormControl(this.editdata.dateDebut),
          dateFin : new FormControl(this.editdata.dateFin),
          rubrique:new FormControl(this.editdata.rubrique.idRubrique),
          contrat:new FormControl(this.editdata.contrat.idContrat),

        });

      }
    })

  }

}
