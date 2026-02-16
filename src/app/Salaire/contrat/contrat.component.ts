import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ContratModel } from './models/contrat.model';
import { ContratService } from './services/contrat.service';
import { TypeContratService } from '../type-contrat/services/typeContrat.service';
import { EchelonService } from '../echelon/services/echelon.service';
import { AgentService } from '../agent/services/agent.service';
import { TypeContratModel } from '../type-contrat/models/typeContrat.model';
import { EchelonModel } from '../echelon/models/echelon.model';
import { AgentModel } from '../agent/models/agent.model';
import { CategorieModel } from '../categorie/models/categorie.models';

@Component({
  selector: 'app-contrat',
  templateUrl: './contrat.component.html',
  styleUrls: ['./contrat.component.css']
})
export class ContratComponent implements OnInit {
  ListTypeC!:TypeContratModel[];
  ListEchelon!:EchelonModel[];
  ListAgent!:AgentModel[];
  ListCategorie!:CategorieModel[];

  
  p: number = 1;
  totalLength: any;
  contrat!: ContratModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newContratFormGroup: FormGroup = new FormGroup({});
  constructor(private contratService: ContratService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private typeContratService:TypeContratService, 
    private echelonService:EchelonService, private agentService:AgentService, private typecService: TypeContratService ) { }
  position!: string;
  displayResponsive!: boolean;
  

  ngOnInit(): void {
    this.OnGetAllContrat();
    this.newContratFormGroup = this.fb.group({
      dateDebut: this.fb.control(null, Validators.required),
      dateFin: this.fb.control(null, Validators.required),
      dateEntreeCateg: this.fb.control(null, Validators.required),
      dateEntreeEchelon: this.fb.control(null, Validators.required),
      categorieInitiale: this.fb.control(null, Validators.required),
      echelonActuel: this.fb.control(null, Validators.required),
      etat: this.fb.control(null, Validators.required),
      agent: this.fb.control(null, Validators.required),
      typeContrat: this.fb.control(null, Validators.required),
      echelon: this.fb.control(null, Validators.required),

    })

    this.typeContratService.getAllTypeContrat().subscribe((data:any)=>{
      this.ListTypeC = data;  
    })

    this.echelonService.getAllEchelon().subscribe((data:any)=>{
      this.ListEchelon = data;})

      this.agentService.getAllAgent().subscribe((data:any)=>{
        this.ListAgent = data;})
    }

  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newContratFormGroup.setValue({
      idContrat: null,
      dateDebut: '',
      dateFin: '',
      dateEntreeCateg: '',
      dateEntreeEchelon: '',
      categorieInitiale:'',
      etat:'',
      agent:'',
      typeContrat:'',
      echelonActuel:'',

    });
    // this.newContratFormGroup.reset();
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllContrat() {
    this.contratService.getAllContrat().subscribe((data) => {
      this.contrat = data;
      this.totalLength = this.contrat.length;
      console.log("list")
    })
  }


  OnSaveContrat() {
    this.submitted = true;
    let contrat: ContratModel[] = this.newContratFormGroup.value;
    this.contratService.saveContrat(this.newContratFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Contrat créé avec succès");
       this.OnGetAllContrat();
        console.log("test")
        //this. OnSetContratActive(contrat.idContrat);
        this.OnVide();
      });
  }

  OnSetContratActive(id:number){
    this.contratService.activerContrat(id).subscribe({
      next:(data)=>{
        this.toastr.success("Contrat actif changée","succès")
        this.OnGetAllContrat()
      }
    })
   }
  // OnGetAllAgent() {
  //   this.agentService.getAllAgent().subscribe((data) => {
  //     this.agent = data;
  //     this.totalLength = this.agent.length;
  //     console.log("list")
  //   })
  // }

  // OnSetContratActive(id:number){
  //   this.contratService.activerContrat(id).subscribe({
  //     next:(data)=>{
  //       this.toastr.success("Agent désactivé","succès")
  //       this.OnGetAllAgent()
  //     }
  //   })
  //  }

  OnDeleteContrat(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce Contrat ?")) {
      this.contratService.deleteContrat(id).subscribe(data => {
        this.OnGetAllContrat()
      })
    }
  }

  OnEditContrat(id: number) {
    this.contratService.getIdContrat(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newContratFormGroup = new FormGroup({
          idContrat: new FormControl(this.editdata.idContrat),
          dateDebut: new FormControl(this.editdata.dateDebut),
          dateFin: new FormControl(this.editdata.dateFin),
          dateEntreeCateg: new FormControl(this.editdata.dateEntreeCateg),
          dateEntreeEchelon: new FormControl(this.editdata.dateEntreeEchelon),
          echelonActuel: new FormControl(this.editdata.echelonActuel.idEchel),
          etat: new FormControl(this.editdata.etat),
          categorieInitiale:new FormControl(this.editdata.categorieInitiale),
          agent:new FormControl(this.editdata.agent.idAgent),
          typeContrat:new FormControl(this.editdata.typeContrat.idTypeC),
        });

      }
    })

  }
}


