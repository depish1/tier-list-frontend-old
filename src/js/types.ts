import { Element } from "./Components/Element";

export type ApiDataType = {
    id: string;
    name: string;
    image: string;
    yt: string;
}

export type DataType = {
    item: ApiDataType;
    element: Element;
}