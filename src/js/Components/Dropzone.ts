import { App } from "../App";

const ROW_ELEMENTS_COUNT = 12;

const PLACEHOLDER_ID = "_PLACEHOLDER_";

type ElementsDataType = {
    id: string;
    el: HTMLElement;
};

export class Dropzone {
    app: App;
    elementsData: ElementsDataType[] | null = null;
    dragoverElement: ElementsDataType | null = null;
    createElement: <K extends keyof HTMLElementTagNameMap>(element: K, cssClass?: string, id?: string, parent?: HTMLElement | null) => HTMLElementTagNameMap[K];


    constructor(app: App) {
        this.app = app;
        this.createElement = app.createElement;
    }

    getDragoverRow(event: DragEvent, elementsData: ElementsDataType[]): number {
        const currentTarget = event.currentTarget as HTMLElement;
        const containerRect = currentTarget.getBoundingClientRect();
        const containerTop = containerRect.top +  window.scrollY;
        const rowsCount = Math.ceil(elementsData.length/ROW_ELEMENTS_COUNT) || 1;
        const rowHeight = containerRect.height/rowsCount;
        const {pageY} = event;
        for(let i = 1; i <= rowsCount; i++) {
            const topRow = containerTop + (i-1)*rowHeight;
            const bottomRow = containerTop + i * rowHeight;
            if(pageY > topRow && pageY <= bottomRow) {
                return i;
            };
        };
        
        return 0;
    };

    getDragoverElement(event: DragEvent, elementsData: ElementsDataType[]) {
        event.preventDefault();
        const rowNumber = this.getDragoverRow(event, elementsData);
        const {pageX} = event;
        const currentTarget = event.currentTarget as HTMLElement;
        const lastElementPrevRowIndex = (rowNumber - 1) * ROW_ELEMENTS_COUNT -1;
        const lastElementPrevRow = lastElementPrevRowIndex >= 0 ? elementsData[lastElementPrevRowIndex] : null;
        const rowElements = elementsData.slice((rowNumber-1) * ROW_ELEMENTS_COUNT, rowNumber*ROW_ELEMENTS_COUNT);

        if(!rowElements.length) return lastElementPrevRow;
        const containerRect = currentTarget.getBoundingClientRect();
        const containerLeftEdge = containerRect.left;
        const middles = rowElements.map(({el}) => {
            const elRect = el.getBoundingClientRect();
            return elRect.left + elRect.width/2+12;
        });

        const distances = [containerLeftEdge, ...middles].map(el => Math.abs(pageX - el));
        const minIdx = distances.reduce((prev, curr, i, arr) => curr < arr[prev] ? i : prev,0);
        return minIdx === 0 ? lastElementPrevRow : rowElements[minIdx - 1];
    };

    addPlaceholder(event: DragEvent, elementBefore?: ElementsDataType) {
        if(!this.elementsData) return;
        const placeholder = this.createElement('div', 'element-wrapper placeholder', `element-placeholder`);
        const currentTarget = event.currentTarget as HTMLElement;
        const oldPlaceholder = document.getElementById('element-placeholder');
        oldPlaceholder?.parentNode?.removeChild(oldPlaceholder);
        if(!elementBefore) {
            currentTarget.prepend(placeholder);
        } else {
            elementBefore.el.after(placeholder);
        };
    };

    resetDragAndDrop() {
        const oldPlaceholder = document.getElementById('element-placeholder');
        oldPlaceholder?.parentNode?.removeChild(oldPlaceholder);
        this.elementsData = null;
        this.dragoverElement = null;
    }


    dragenterHandler(event: DragEvent) {
        const currentTarget = event.currentTarget as HTMLElement;
        const elements = [...currentTarget.querySelectorAll('.element-wrapper')] as unknown as HTMLElement[];
        this.elementsData = elements.map(el => ({id: el.id, el}));
    };

    dragoverHandler(event: DragEvent) {
        event.preventDefault();
        const draggable = document.querySelector('.dragging');
        if (!this.elementsData || !draggable) return;
        const dragoverElement = this.getDragoverElement(event, this.elementsData);
        if(!dragoverElement) return this.addPlaceholder(event);
        if(dragoverElement?.el === this.dragoverElement?.el || dragoverElement?.id === PLACEHOLDER_ID) return;
        this.addPlaceholder(event, dragoverElement);
    };

    dragleaveHandler(event: DragEvent) {
        const {target, currentTarget} = event;
        if(target === currentTarget) {
            this.resetDragAndDrop();
        }
     
    }

    dropHandler(event: DragEvent) {
        event.preventDefault();
        const placeholder = document.getElementById('element-placeholder');
        const draggable = document.querySelector('.dragging');
        if(!placeholder || !draggable) return;
        placeholder.after(draggable);
        this.resetDragAndDrop();
    }
}