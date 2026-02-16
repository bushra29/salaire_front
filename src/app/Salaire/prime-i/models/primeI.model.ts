import { ContratModel } from "../../contrat/models/contrat.model";
import { RubriqueModel } from "../../rubrique/models/rubrique.model";
import { TypeContratModel } from "../../type-contrat/models/typeContrat.model";

export interface PrimeIModel{
    idPrimeI: number;
    montant:number;
    dateDebut:Date;
    dateFin:Date;
    contrat:any;
    rubrique:any;
}