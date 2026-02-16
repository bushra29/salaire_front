import { PorteeModel } from "../../portee/models/portee.models";
import { PrimeIModel } from "../../prime-i/models/primeI.model";
import { RetenueModel } from "../../retenue/models/retenue.model";
import { SensModel } from "../../sens/models/sens.model";
import { TypeRubriqueModel } from "../../type-rubrique/models/typeRubrique.model";

export interface RubriqueModel{
    idRubrique: number;
    libelleRubri: string;
    retenue:any;
    portee:any;
    taux:number;
    sens:any;
    
}