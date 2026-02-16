import { CategorieModel } from "../../categorie/models/categorie.models";


export interface EchelonModel {
    libelleEchel: string;
    salaire: number;
    idEchel: number;
    categorie:any;
    rang:number;
}

