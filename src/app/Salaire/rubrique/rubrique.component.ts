import { Component, OnInit } from '@angular/core';
import { map } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RubriqueModel } from './models/rubrique.model';
import { RubriqueService } from './services/rubrique.service';
import { RetenueService } from '../retenue/services/retenue.service';
import { SensService } from '../sens/services/sens.service';
import { PorteeService } from '../portee/services/service.model';
import { TypeRubriqueService } from '../type-rubrique/services/typeRubrique.service';
import { RetenueModel } from '../retenue/models/retenue.model';
import { TypeRubriqueModel } from '../type-rubrique/models/typeRubrique.model';
import { PorteeModel } from '../portee/models/portee.models';
import { SensModel } from '../sens/models/sens.model';
import { PrimeIModel } from '../prime-i/models/primeI.model';
import { PrimeIService } from '../prime-i/services/prime-i.service';

@Component({
  selector: 'app-rubrique',
  templateUrl: './rubrique.component.html',
  styleUrls: ['./rubrique.component.css']
})
export class RubriqueComponent implements OnInit {
  ListTypeR!:TypeRubriqueModel[];
  ListPortee!:PorteeModel[];
  ListSens!:SensModel[];
  ListRubrique!:RubriqueModel[];
  p: number = 1;
  totalLength: any;
  rubrique!: RubriqueModel[];
  editdata: any;
  submitted: boolean = false;


  public errorMessage: string = "";
  public successMsg: string = "";

  public newRubriqueFormGroup: FormGroup = new FormGroup({});
  constructor(private rubriqueService: RubriqueService, private fb: FormBuilder, private router: Router, private toastr: ToastrService, 
    private sensService:SensService, private porteeService:PorteeService, private typeRubriqueService:TypeRubriqueService ) { }
  position!: string;
  displayResponsive!: boolean;


  ngOnInit(): void {
    this.OnGetAllRubrique();
    this.newRubriqueFormGroup = this.fb.group({
      idRubrique: this.fb.control(null, Validators.required),
      libelleRubri: this.fb.control(null, Validators.required),
    sens: this.fb.control(null, Validators.required),
    portee: this.fb.control(null, Validators.required),
    taux: this.fb.control(null, Validators.required),
   
  
  
  })
    
   
      

    this.typeRubriqueService.getAllTypeRubrique().subscribe((data:any)=>{
      this.ListTypeR= data;})

    this.porteeService.getAllPortee().subscribe((data:any)=>{
      this.ListPortee = data;})

    this.sensService.getAllSens().subscribe((data:any)=>{
      this.ListSens = data;})


  }


  //Fonction pour initialiser les champs apres un save ou un edit
  OnVide() {
    this.newRubriqueFormGroup.setValue({
      idRubrique: null,
      libelleRubri: '',
      taux:'',
      sens:'',
      portee:'',
     
    });
  }

  showResponsiveDialog() {
    this.displayResponsive = true;
  }

  OnGetAllRubrique() {
    this.rubriqueService.getAllRubrique().subscribe((data) => {
      this.rubrique = data;
      this.totalLength = this.rubrique.length;
      console.log("list")
    })
  }


  OnSaveRubrique() {
    this.submitted = true;
    let rubrique: RubriqueModel[] = this.newRubriqueFormGroup.value;
    this.rubriqueService.saveRubrique(this.newRubriqueFormGroup.value).subscribe(
      data => {
        this.toastr.success("Rubrique ajouté avec succès");
        this.OnGetAllRubrique();
        console.log("test")
        this.OnVide();
      });
  }

  OnDeleteRubrique(id: number) {
    if (confirm("Voulez- vous vraiment supprimer cette rubrique ?")) {
      this.rubriqueService.deleteRubrique(id).subscribe(data => {
        this.OnGetAllRubrique()
      })
    }
  }

  OnEditRubrique(id: number) {
    this.rubriqueService.getIdRubrique(id).subscribe(data => {
      this.editdata = data
      if (this.editdata != null) {
        this.newRubriqueFormGroup = new FormGroup({
          idRubrique: new FormControl(this.editdata.idRubrique),
          libelleRubri: new FormControl(this.editdata.libelleRubri),
          sens:new FormControl(this.editdata.sens.idSens),
          portee:new FormControl(this.editdata.portee.idPortee),
          taux:new FormControl(this.editdata.portee.taux),
        });

      }
    })

  }

}


