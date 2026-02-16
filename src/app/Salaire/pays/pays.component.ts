import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, map, throwError } from "rxjs";
import { PaysModel } from './models/pays.model';
import { PaysService } from './services/pays.service';

@Component({
  selector: 'app-pays',
  templateUrl: './pays.component.html',
  styleUrls: ['./pays.component.css']
})
export class PaysComponent implements OnInit {

  p:number=1;
  totalLength:any;
  pays!: PaysModel[];
  editdata:any;
  submitted:boolean=false;
  

  public errorMessage: string = "";
  public successMsg: string = "";

  public newPaysFormGroup: FormGroup = new FormGroup({});

  constructor(private paysService: PaysService, private fb: FormBuilder, private router: Router,private toastr: ToastrService) {} //Create dummy data

  position!: string;
  displayResponsive!: boolean;

  public nomPays = new FormControl();
  public libelleNationnalite = new FormControl();

  ngOnInit(): void {
 
//-------------------------------Fonctions---------------------------------------
    this.OnGetAllPays();
   
    
    this.newPaysFormGroup = this.fb.group({
      nomPays: this.fb.control(null, Validators.required),
      libelleNationnalite: this.fb.control(null, Validators.required)
    })
  
  }

//Fonction pour initialiser les champs apres un save ou un edit
  OnVide(){
    this.newPaysFormGroup.setValue({
      idPays:null,
      nomPays:'',
      libelleNationnalite:''
    });
    this.newPaysFormGroup.reset();
  }

 


  
  OnGetAllPays(){
    this.paysService.getAllPays().subscribe((data) => {this.pays = data;
    this.totalLength=this.pays.length;
    console.log("list")
  })
  }

  OnSavePays() {
    this.submitted=true;
    if(this.newPaysFormGroup.invalid)return;
    let pays: PaysModel[] = this.newPaysFormGroup.value;
    this.paysService.savePays(this.newPaysFormGroup.value).subscribe(
      (data) => {
        this.toastr.success("Pays ajouté avec succès");
        this.OnGetAllPays();
          this.newPaysFormGroup.value.nomPays='';
          this.newPaysFormGroup.value.libelleNationnalite='';
          this.OnVide();
      });
  }

  OnDeletePays(id: number) {
    if (confirm("Voulez- vous vraiment supprimer ce pays?")) {
      this.paysService.deletePays(id).subscribe(data=>{
        this.OnGetAllPays()
      })        
   

    }

  }

  OnEditPays(id:number){
    this.paysService.getIdPays(id).subscribe(data=>{
      this.editdata=data
      if (this.editdata!=null)
      {
        this.newPaysFormGroup=new FormGroup({
          idPays :new FormControl(this.editdata.idPays),
          nomPays:new FormControl(this.editdata.nomPays),
          libelleNationnalite:new FormControl(this.editdata.libelleNationnalite)
        });
        
      }
    })
    
  }
}
  