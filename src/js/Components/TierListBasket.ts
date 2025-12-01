import { App } from "../App";
import { Dropzone } from "./Dropzone";
import { Element } from "../Components/Element";
import { ApiDataType } from "../types";



export class TierListBasket extends Dropzone {
    constructor(app: App,  data: ApiDataType[], wrapper: HTMLElement, isDragAndDropActive: boolean, clickHandler?: (id: string, name: string, domEl: Element) => void) {
        super(app);
        this.renderElements(data, wrapper, isDragAndDropActive, clickHandler);

    };

    async renderElements(data: ApiDataType[],container: HTMLElement, isDragAndDropActive: boolean, clickHandler?: (id: string, name: string, domEl: Element) => void) {
        if(!data) return;
        const wrapper = this.createElement('div', 'elements-wrapper', 'elements-wrapper-basket', container);
        data.forEach((item, ) => {
            new Element(this.app, item, wrapper, isDragAndDropActive, clickHandler)
        });
        if(isDragAndDropActive) {
            wrapper.addEventListener('drop', this.dropHandler.bind(this));
            wrapper.addEventListener('dragover', this.dragoverHandler.bind(this));
            wrapper.addEventListener('dragenter', this.dragenterHandler.bind(this));
            wrapper.addEventListener('dragleave', this.dragleaveHandler.bind(this));
        };
    }; 
};