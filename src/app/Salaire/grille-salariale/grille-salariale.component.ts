 import { Component, OnInit } from '@angular/core';
 import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PrimeIModel } from '../prime-i/models/primeI.model';
import { PrimeGModel } from '../prime-g/models/primeG.model';
import { RetenueModel } from '../retenue/models/retenue.model';
import { BulletinSalaireModel } from '../bulletin-salaire/models/bulletinSalaire.models';
import { GrilleSalarialeModel } from './models/grille.model';
import { GrilleSalarialeService } from './services/grille.service';
import { PrimeGService } from '../prime-g/services/primeG.service';
import { BulletinSalaireService } from '../bulletin-salaire/services/bulletinSalaire.services';
import { RetenueService } from '../retenue/services/retenue.service';
import { PrimeIService } from '../prime-i/services/prime-i.service';
import { ContratModel } from '../contrat/models/contrat.model';
import { ContratService } from '../contrat/services/contrat.service';

@Component({
  selector: 'app-grille-salariale',
  templateUrl: './grille-salariale.component.html',
  styleUrls: ['./grille-salariale.component.css']
})
export class GrilleSalarialeComponent implements OnInit {
  ListPrimeIndividuelle!:PrimeIModel[];
  ListPrimeGlobale!:PrimeGModel[];
  ListContrat!:ContratModel[];
  //ListAvance!:AvanceModel[];
  ListRetenue!:RetenueModel[];
  ListBulletin!:BulletinSalaireModel[];

  p: number = 1;
  totalLength: any;
  grilleSalariale!: GrilleSalarialeModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newGrilleSalarialeFormGroup: FormGroup = new FormGroup({});

  constructor(private grilleSalarialeService: GrilleSalarialeService , private fb: FormBuilder, private router: Router, private toastr: ToastrService, private primeGService:PrimeGService,
    private primeIService:PrimeIService,private contratService:ContratService, private bulletinSalaireService:BulletinSalaireService, private retenueService:RetenueService) { }

  ngOnInit(): void {
    this.OnGetAllGrilleSalaire();
    this.newGrilleSalarialeFormGroup = this.fb.group({
      idGrille:this.fb.control(null, Validators.required),
      dateGrille: this.fb.control(null, Validators.required),
      montantSalaire: this.fb.control(null, Validators.required),
      montantPrimeG: this.fb.control(null, Validators.required),
      montantPrimeI: this.fb.control(null, Validators.required),
      montantRetenue: this.fb.control(null, Validators.required),
      tauxPrimeI: this.fb.control(null, Validators.required),
      tauxPrimeG: this.fb.control(null, Validators.required),
      tauxRetenue: this.fb.control(null, Validators.required),
      tauxPatron: this.fb.control(null, Validators.required),
      tauxEmploy: this.fb.control(null, Validators.required),
      tauxFixe: this.fb.control(null, Validators.required),
     bulletinSalaire: this.fb.control(null, Validators.required),
      primeGlobale: this.fb.control(null, Validators.required),
      primeIndividuelle: this.fb.control(null, Validators.required),
     retenue: this.fb.control(null, Validators.required),
    })

    this.bulletinSalaireService.getAllBulletinSalaire().subscribe((data:any)=>{
      this.ListBulletin = data;  
    })

    this.retenueService.getAllRetenue().subscribe((data:any)=>{
      this.ListRetenue = data;})

      this.primeGService.getAllPrimeG().subscribe((data:any)=>{
        this.ListPrimeGlobale = data;})

        this.primeIService.getAllPrimeI().subscribe((data:any)=>{
          this.ListPrimeIndividuelle = data;})

  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    console.log("les champs sont vides")
    this.newGrilleSalarialeFormGroup.setValue({
      
      idGrille: null,
      dateGrille: '',
      montantSalaire:'',
      montantPrimeG: '',
      montantPrimeI: '',
      montantRetenue: '',
      tauxPg:'',
      tauxPi:'',
      tauxRetenue:'',
      tauxPatron:'',
      tauxEmploy:'',
      tauxFixe:'',
     avance:'',
     bulletinSalaire: '',
      primeGlobale: '',
      primeIndividuelle: '',
       retenue: '',

    });

   
    this.newGrilleSalarialeFormGroup.reset();
  }


  OnGetAllGrilleSalaire() {
    this.grilleSalarialeService.getAllGrilleSalariale().subscribe((data) => {
      this.grilleSalariale = data;
      this.totalLength = this.grilleSalariale.length;
      console.log("list")
    })
  }
 


  OnSaveGrilleSalariale() {
   
    this.submitted = true;
   let grilleSalariale: GrilleSalarialeModel[] = this.newGrilleSalarialeFormGroup.value;
    this.grilleSalarialeService.saveGrilleSalariale(this.newGrilleSalarialeFormGroup.value).subscribe(
      data => {
         this.toastr.success("Info ajouté avec succès");
        this.OnGetAllGrilleSalaire();
        console.log("test")
        this.OnVide();
        
      });
    
  }
  OnDeleteAgent(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette info ?")) {
      this.grilleSalarialeService.deleteGrilleSalariale(id).subscribe(data => {
        this.OnGetAllGrilleSalaire()
      })
    }
  }
  /*details(idAgent: number) {
    this.router.navigate(['agent-details/'+idAgent]).then()
  }

  OnSetAgentActive(id:number){
    this.agentService.activerAgent(id).subscribe({
      next:(data)=>{
        this.toastr.success("Agent activé","succès")
        this.OnGetAllAgent()
      }
    })
   }*/

  OnEditGrilleSalariale(id: number) {
    this.grilleSalarialeService.getIdGrilleSalariale(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newGrilleSalarialeFormGroup = new FormGroup({
          idGrille: new FormControl(this.editdata.idGrille),
          dateGrille: new FormControl(this.editdata.dateGrille),
          montantSalaire: new FormControl(this.editdata.montantSalaire),
          montantPrimeI: new FormControl(this.editdata.montantPrimeI),
          montantPrimeG: new FormControl(this.editdata.montantPrimeG),
          montantRetenue: new FormControl(this.editdata.montantRetenue),
          tauxPi: new FormControl(this.editdata.tauxPi),
          tauxPg: new FormControl(this.editdata.tauxPg),
          tauxRetenue: new FormControl(this.editdata.tauxRetenue),
          tauxPatron: new FormControl(this.editdata.tauxPatron),
          tauxEmploy: new FormControl(this.editdata.tauxEmploy),
          tauxFixe: new FormControl(this.editdata.tauxFixe),
        });

      }
    })

  }

}
