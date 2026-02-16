import { FonctionModel } from "../../fonction/models/fonction.model";
import { InstitutionModel } from "../../institution/models/institution.model";
import { ModePModel } from "../../mode-p/models/modeP.model";
import { PaysModel } from "../../pays/models/pays.model";
import { SituationMModel } from "../../situation-m/models/situationM.model";
import { TitreModel } from "../../titre/models/titre.model";

export interface AgentModel {
    idAgent: number;
    matricule:String;
    nomAgent: String;
    dateNaiss: Date;
    contact: String;
    numCompte: number;
    dateEmbau: Date;
    genre: String;
    etat:Boolean;
    prenomAgent: String;
    email: String;
    fonction: any;
    titre: any;
     modeDePaiement: any;
    institutionFinanciere: any;
    situationMatrimoniale: any;
    pays: any;
    dateMin:Date;
   

}