import { ApiDataType } from "../types";
import { DataColectorsPoliticians } from "./DataColectorPoliticians";
import { DataColectorsHPCharacters } from "./DataColectorsHPCharacters";
import { DataColectorsNarutoCharacters } from "./DataColectorsNarutoCharacters";

export class DataColector {
    static getData(key: string): Promise<ApiDataType[]> {
        switch(key) {
            case 'naruto_characters':
                return DataColectorsNarutoCharacters.getData();
            case 'hp_characters':
                return DataColectorsHPCharacters.getData();
            case 'politicians':
                return DataColectorsPoliticians.getData();
            default:
                throw new Error('Invalid key');
        }
    }
}