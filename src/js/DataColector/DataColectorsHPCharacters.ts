import { ApiDataType } from "../types";


export class DataColectorsHPCharacters  {
    static url = "http://localhost:3000/hp_characters"

    static getData() {
        return this.fetchData();
    }

    static async fetchData() {
        const resp = await fetch(this.url);
        const data = await resp.json() as ApiDataType[];
        return data;
    }
}