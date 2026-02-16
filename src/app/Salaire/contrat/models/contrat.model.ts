import { AgentModel } from "../../agent/models/agent.model";
import { EchelonModel } from "../../echelon/models/echelon.model";
import { TypeContratModel } from "../../type-contrat/models/typeContrat.model";

export interface ContratModel {
    idContrat: number;
    dateDebut: Date;
    dateFin: Date;
    dateEntreeEchelon: Date;
    dateEntreeCateg:Date
    categorieInitiale:string;
    etat:boolean;
    typeContrat:any;
    echelon:any;
    agent:any;
    categorie:any;
}

