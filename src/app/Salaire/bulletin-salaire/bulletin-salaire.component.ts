import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment.prod';
import { AnneeModel } from '../annee/models/annee.model';
import { AnneeService } from '../annee/services/annee.service';
import { GrilleSalarialeModel } from '../grille-salariale/models/grille.model';
import { GrilleSalarialeService } from '../grille-salariale/services/grille.service';
import { MoisModel } from '../mois/models/mois.model';
import { MoisService } from '../mois/services/mois.service';
import { BulletinSalaireModel } from './models/bulletinSalaire.models';
import { BulletinSalaireService } from './services/bulletinSalaire.services';

@Component({
  selector: 'app-bulletin-salaire',
  templateUrl: './bulletin-salaire.component.html',
  styleUrls: ['./bulletin-salaire.component.css']
})
export class BulletinSalaireComponent implements OnInit {

  ListAnnee!:AnneeModel[];
  ListMois!:MoisModel[];
  grilleSalariale!:GrilleSalarialeModel[];

  p: number = 1;
  totalLength: any;
  bulletinSalaire!: BulletinSalaireModel[];
  editdata: any;
  submitted: boolean = false;
  host=environment.backendHost+"etat/Imprimer";
  host1=environment.backendHost+"etat/ImprimerF";


  public errorMessage: string = "";
  public successMsg: string = "";

  public newBulletinFormGroup: FormGroup = new FormGroup({});
  constructor(private bulletinSalaireService: BulletinSalaireService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private anneeService:AnneeService,
    private moisService:MoisService, private grilleService:GrilleSalarialeService) { }

  ngOnInit(): void {
    this.OnGetAllBulletinSalaire();
    this.newBulletinFormGroup = this.fb.group({
      idBulletin:this.fb.control(null, Validators.required),
      mois: this.fb.control(null, Validators.required),
      annee: this.fb.control(null, Validators.required),
     etat: this.fb.control(null, Validators.required),
      
  })
  this.anneeService.getAllAnnee().subscribe((data:any)=>{
    this.ListAnnee = data;  
  })
  this.moisService.getAllMois().subscribe((data:any)=>{
    this.ListMois = data;  
  })

}

//Fonction pour initialiser les champs apres un save ou un edit
OnVide() {
  console.log("les champs sont vides")
  this.newBulletinFormGroup.setValue({
    idBulletin: null,
    mois: '',
    annee: '',
    etat: '',

  });

 
  this.newBulletinFormGroup.reset();
}

OnGetAllBulletinSalaire() {
  this.bulletinSalaireService.getAllBulletinSalaire().subscribe((data) => {
    this.bulletinSalaire = data;
    this.totalLength = this.bulletinSalaire.length;
    console.log("list")
  })
}
OnSetContratActive(id:number){
  this.bulletinSalaireService.activerBulletinSalaire(id).subscribe({
    next:(data)=>{
      this.toastr.success("bulletin désactivé","succès")
      this.OnGetAllBulletinSalaire()
    }
  })
 }


OnSaveBulletinSalaire() {
 
  this.submitted = true;
  let bulletinSalaire: BulletinSalaireModel[] = this.newBulletinFormGroup.value;
  this.bulletinSalaireService.saveBulletinSalaire().subscribe(
    data => {
       this.toastr.success("Bulletin ajouté avec succès");
      this.OnGetAllBulletinSalaire();
      console.log("test")
      this.OnVide();
      
    });
  
}
OnDeleteBulletin(id: number) {
  if (confirm("Voulez- vous vraiment supprimer ce bulletin ?")) {
    this.bulletinSalaireService.deleteBulletinSalaire(id).subscribe(data => {
      this.OnGetAllBulletinSalaire()
    })
  }
}
 OnGetAllGrilleSalaire() {
    this.grilleService.getAllGrilleSalariale().subscribe((data) => {
      this.grilleSalariale = data;
      this.totalLength = this.grilleSalariale.length;
      console.log("list")
    })
  }
 
OnTraiter(id: number) {
  if (confirm("Voulez- vous vraiment faire le traitement?")) {
    this.grilleService.traiterSalaire(id).subscribe(data => {
      this.OnGetAllGrilleSalaire();
      this.toastr.success("Traitement en cours")
      if (this.grilleSalariale.length>0){
        this.toastr.success("Traitement terminé")
      }
    })
  }
}
OnImprimerBulletin(id:number){
  if (confirm("Voulez- vous vraiment faire le traitement?")) {
    this.bulletinSalaireService.imprimerBulletin(id).subscribe(data=>{
      this.toastr.success("Impression terminée avec succès")})}}
    
  

details(idBulletin: number) {
  this.router.navigate(['bulletin-details/'+idBulletin]).then()
}

OnSetBulletinActive(id:number){
  this.bulletinSalaireService.activerBulletinSalaire(id).subscribe({
    next:(data)=>{
      this.toastr.success("Bulletin activé","succès")
      this.OnGetAllBulletinSalaire()
    }
  })
 }

OnEditBulletin(id: number) {
  this.bulletinSalaireService.getIdBulletinSalaire(id).subscribe(data => {
    this.editdata = data
    if (this.editdata != null) {
      this.newBulletinFormGroup = new FormGroup({
        idBulletin: new FormControl(this.editdata.idBulletin),
        annee: new FormControl(this.editdata.annee),
        mois: new FormControl(this.editdata.mois),
        etat: new FormControl(this.editdata.etat),
      });

    }
  })

}

}

