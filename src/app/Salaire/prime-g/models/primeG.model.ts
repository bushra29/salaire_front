import { CategorieModel } from "../../categorie/models/categorie.models";
import { RubriqueModel } from "../../rubrique/models/rubrique.model";

export interface PrimeGModel{
    idPrimeG: number;
    montant:number;
    dateDebut:Date;
    dateFin:Date;
    categorie:any;
    rubrique:any;

}