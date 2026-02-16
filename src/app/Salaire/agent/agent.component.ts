import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AgentModel } from './models/agent.model';
import { AgentService } from './services/agent.service';
import { ReactiveFormsModule } from '@angular/forms';
import { FonctionModel } from '../fonction/models/fonction.model';
import { FonctionService } from '../fonction/services/fonction.service';
import { TitreService } from '../titre/services/titre.service';
import { PaysService } from '../pays/services/pays.service';
import { SituationMService } from '../situation-m/services/situationM.service';
import { InstitutionService } from '../institution/services/institution.service';
import { ModePService } from '../mode-p/services/modeP.service';
import { InstitutionModel } from '../institution/models/institution.model';
import { TitreModel } from '../titre/models/titre.model';
import { PaysModel } from '../pays/models/pays.model';
import { ModePModel } from '../mode-p/models/modeP.model';
import { SituationMModel } from '../situation-m/models/situationM.model';
import { ContratService } from '../contrat/services/contrat.service';




@Component({
  selector: 'app-agent',
  templateUrl: './agent.component.html',
  styleUrls: ['./agent.component.css']
})

export class AgentComponent implements OnInit {
  searchText:any;
  ListFonction!:FonctionModel[];
  ListTitre!:TitreModel[];
  ListPays!:PaysModel[];
  ListInsti!: InstitutionModel[];
  ListModeP!:ModePModel[];
  ListSitMat!:SituationMModel[];
  ListAgent!:AgentModel[];
 // dateMin:Date = ['23-08-2006']

  p: number = 1;
  totalLength: any;
  agent!: AgentModel[];
  editdata: any;
  submitted: boolean = false;
  keyword!:string;
  searchInput: string = "";
  agents=Array<{
    
  }>();
  agentTable=Array<any>();
 /* agents!:[];
  agentTable!:[];
  type classeVoiture = Array<{identifiant: number, libelle: string}>;*/


  public errorMessage: string = "";
  public successMsg: string = "";

  public newAgentFormGroup!: FormGroup;
  public SearchFormGroup!:FormGroup;
  constructor(private agentService: AgentService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private fonctionService:FonctionService, private titreService:TitreService,
    private paysService:PaysService,private situationMService:SituationMService, private institutionService:InstitutionService, 
    private modePService:ModePService, private contratService:ContratService  ) { }
  position!: string;
  displayResponsive!: boolean;



  ngOnInit(): void {

    this.OnGetAllAgent();
    this.SearchFormGroup=this.fb.group
    ({
      //keyword:this.fb.control(null, Validators.required)
      //le pn vient peut etre d'ivi 
      // c'est pour faire quoi ca initialiser le contu de mon form group ici je n'ai que le keyword ok
    })


    this.newAgentFormGroup = this.fb.group({
      idAgent:this.fb.control(null, Validators.required),
      matricule:this.fb.control(null, Validators.required),
      nomAgent: this.fb.control(null, Validators.required),
      dateNaiss: this.fb.control(null, Validators.required),
      contact: this.fb.control(null, Validators.required),
      numCompte: this.fb.control(null, Validators.required),
      dateEmbau: this.fb.control(null, Validators.required),
      genre: this.fb.control(null, Validators.required),
      prenomAgent: this.fb.control(null, Validators.required),
      email: this.fb.control(null, Validators.required),
      fonction: this.fb.control(null, Validators.required),
      titre: this.fb.control(null, Validators.required),
      pays: this.fb.control(null, Validators.required),
      institutionFinanciere: this.fb.control(null, Validators.required),
      modeDePaiement: this.fb.control(null, Validators.required),
     situationMatrimoniale: this.fb.control(null, Validators.required),
      
    })

    this.fonctionService.getAllFonction().subscribe((data:any)=>{
      this.ListFonction = data;  
    })

    this.titreService.getAllTitre().subscribe((data:any)=>{
      this.ListTitre = data;})

      this.paysService.getAllPays().subscribe((data:any)=>{
        this.ListPays = data;})

        this.institutionService.getAllInstitution().subscribe((data:any)=>{
          this.ListInsti = data;})

          this.modePService.getAllModeP().subscribe((data:any)=>{
            this.ListModeP= data;})

            this.situationMService.getAllSituationM().subscribe((data:any)=>{
              this.ListSitMat = data;})
  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    console.log("les champs sont vides")
    this.newAgentFormGroup.setValue({
      idAgent: null,
      matricule:'',
      nomAgent: '',
      dateNaiss: '',
      contact: '',
      numCompte: '',
      dateEmbau: '',
      genre: '',
      prenomAgent: '',
      email: '',
      fonction:'',
      titre:'',
      pays:'',
      institutionFinanciere:'',
      modeDePaiement:'',
      situationMatrimoniale:''

    });

   
    this.newAgentFormGroup.reset();
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllAgent() {
    this.agentService.getAllAgent().subscribe((data) => {
      this.agent = data;
      this.agents=data;
      this.agentTable=data;
      this.totalLength = this.agent.length;
      console.log("list")
    })
  }
  OnSetContratActive(id:number){
    this.contratService.activerContrat(id).subscribe({
      next:(data)=>{
        this.toastr.success("Agent désactivé","succès")
        this.OnGetAllAgent()
      }
    })
   }
//soit je vais plus utiliser reactive form et suivre un tuto sur ngx search attends essaye d'afficher uun alert qui retourne l'id de 
// l'agent lorsqu'on clique sur edit

  OnSaveAgent() {
   
    this.submitted = true;
   let agent: AgentModel[] = this.newAgentFormGroup.value;
    this.agentService.saveAgent(this.newAgentFormGroup.value).subscribe(
      data => {
         this.toastr.success("Agent ajouté avec succès");
        this.OnGetAllAgent();
        console.log("test")
        this.OnVide();
        
      });
    
  }
  OnDeleteAgent(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cet agent ?")) {
      this.agentService.deleteAgent(id).subscribe(data => {
        this.OnGetAllAgent()
      })
    }
  }

  OnGetNbreAgent() {
      this.agentService.getNbreAgent(this.newAgentFormGroup.value).subscribe(data => {
        this.OnGetAllAgent()
      })
    }
  
  //NbreAgent=this.agentService.getNbreAgent(this.newAgentFormGroup.value);
/*OnSearchAgent(keyword:string) {
  this.SearchFormGroup.value.keyword;
  alert("keyword:"+ this.SearchFormGroup.value.keyword);
       this.agentService.searchAgent(keyword).subscribe(data => {
       this.OnGetAllAgent();
      })
    }*/
    OnSearch() {
      //this.page = 1;
      if (!this.searchInput) {
        this.OnGetAllAgent();
      } else {
          this.agents = this.agentTable.filter(a =>
              a.nomAgent.toLocaleLowerCase().match(this.searchInput.toLocaleLowerCase()) ||
              a.prenomAgent.toLocaleLowerCase().match(this.searchInput.toLocaleLowerCase())
          );
      }
  }

   /*  OnSearchAgent(keyword:string) {
      let kw=this.SearchFormGroup.value.keyword;
      this agent=this.agentService.searchAgent(kw);
          this.agentService.searchAgent(keyword).subscribe(data => {
            this.OnGetAllAgent()
          })
        }*/
  
  details(idAgent: number) {
    this.router.navigate(['agent-details/'+idAgent]).then()
  }

  OnSetAgentActive(id:number){
    this.agentService.activerAgent(id).subscribe({
      next:(data)=>{
        this.toastr.success("Agent activé","succès")
        this.OnGetAllAgent()
      }
    })
   }

  OnEditAgent(id: number) {
    this.agentService.getIdAgent(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newAgentFormGroup = new FormGroup({
          idAgent: new FormControl(this.editdata.idAgent),
          nomAgent: new FormControl(this.editdata.nomAgent),
          matricule:new FormControl(this.editdata.matricule),
          dateNaiss: new FormControl(this.editdata.dateNaiss),
          contact: new FormControl(this.editdata.contact),
          numCompte: new FormControl(this.editdata.numCompte),
          dateEmbau: new FormControl(this.editdata.dateEmbau),
          genre: new FormControl(this.editdata.genre),
          prenomAgent: new FormControl(this.editdata.prenomAgent),
          email: new FormControl(this.editdata.email),
          institutionFinanciere:new FormControl(this.editdata.institutionFinanciere.idInsti),
          modeDePaiement:new FormControl(this.editdata.modeDePaiement.idModeP),
          fonction:new FormControl(this.editdata.fonction.idFonct),
          titre:new FormControl(this.editdata.titre.idTitre),
          situationMatrimoniale:new FormControl(this.editdata.situationMatrimoniale.idSitMat),
          pays:new FormControl(this.editdata.pays.idPays),
        });

      }
    })

  }

}

