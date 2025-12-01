import { ApiDataType } from "../types";


export class DataColectorsPoliticians {
    static url = "http://localhost:3000/politicians"

    static getData() {
        return this.fetchData();
    }

    static async fetchData() {
        const resp = await fetch(this.url);
        const data = await resp.json() as ApiDataType[];
        return data;
    }
}