import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EchelonModel } from './models/echelon.model';
import { EchelonService } from './services/echelon.service';
import { CategorieService } from '../categorie/services/categorie.service';
import { CategorieModel } from '../categorie/models/categorie.models';

@Component({
  selector: 'app-echelon',
  templateUrl: './echelon.component.html',
  styleUrls: ['./echelon.component.css']
})
export class EchelonComponent implements OnInit {
  ListCategorie!:CategorieModel[];
  p: number = 1;
  totalLength: any;
  echelon!: EchelonModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newEchelonFormGroup: FormGroup ;/*new FormGroup({});*/
  constructor(private echelonService: EchelonService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, private categorieService:CategorieService ) { 
    
    this.newEchelonFormGroup=new FormGroup({
      libelleEchel : new FormControl(),
      salaire:new FormControl(),
      rang:new FormControl()
  })
}
  position!: string;
  displayResponsive!: boolean;
  

  ngOnInit(): void {
    this.OnGetAllEchelon();
    this.newEchelonFormGroup = this.fb.group({
      idEchel:this.fb.control(null, Validators.required),
      libelleEchel: this.fb.control(null, Validators.required),
      salaire: this.fb.control(null, Validators.required),
      rang:this.fb.control(''),


    })

    this.categorieService.getAllCategorie().subscribe((data:any)=>{
      this.ListCategorie = data;  
    })
  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newEchelonFormGroup.setValue({
      idEchel: null,
      libelleEchel: '',
      categorie:'',
      salaire:'',
      rang:'',
    });
    this.newEchelonFormGroup.reset;
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllEchelon() {
    this.echelonService.getAllEchelon().subscribe((data) => {
      this.echelon = data;
      this.totalLength = this.echelon.length;
      console.log("list")
    })
  }


  OnSaveEchelon() {
    this.submitted = true;
    if (this.newEchelonFormGroup.invalid) return;
    let echelon: EchelonModel[] = this.newEchelonFormGroup.value;
    this.echelonService.saveEchelon(this.newEchelonFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Echelon ajouté avec succès");
        this.OnGetAllEchelon();
        this.OnVide();
      });
  }

  OnDeleteEchelon(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette Echelon ?")) {
      this.echelonService.deleteEchelon(id).subscribe(data => {
        this.OnGetAllEchelon()
      })
    }
  }

  OnEditEchelon(id: number) {
    this.echelonService.getIdEchelon(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newEchelonFormGroup = new FormGroup({
          idEchel: new FormControl(this.editdata.idEchel),
          libelleEchel: new FormControl(this.editdata.libelleEchel),
          salaire : new FormControl(this.editdata.salaire),
          categorie: new FormControl(this.editdata.categorie.idCateg),
          rang:new FormControl(this.editdata.rang),
        });

      }
    })

  }

}

