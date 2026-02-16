import { AnyCatcher } from "rxjs/internal/AnyCatcher";
import { BulletinSalaireModel } from "../../bulletin-salaire/models/bulletinSalaire.models";
import { ContratModel } from "../../contrat/models/contrat.model";
import { PrimeGModel } from "../../prime-g/models/primeG.model";
import { PrimeIModel } from "../../prime-i/models/primeI.model";
import { RetenueModel } from "../../retenue/models/retenue.model";


export interface GrilleSalarialeModel {
    idGrille: number;
    dateGrille: Date;
    montantSalaire: number;
    montantPrimeG: number;
    montantPrimeI: number;
    montantRetenue: number;
    tauxPg:number;
    tauxPi:number;
    tauxRetenue:number;
    tauxPatron:number;
    tauxEmploy:number;
    tauxFixe:number;
   avance:any;
   bulletinSalaire: any;
    primeGlobale: any;
    primeIndividuelle:any;
     retenue: any;
     contrat:any;

}