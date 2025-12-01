import { App } from "../App";
import { Tooltip } from "./Tooltip";
import { ApiDataType } from "../types";
import { Modal } from "./Modal";



export class Element {
    app: App;
    data: ApiDataType;
    wrapper: HTMLElement;
    tooltip: Tooltip | undefined;
    modal: Modal;
    elements: HTMLElement[] | undefined;
    elementWrapper: HTMLElement | undefined;
    handleClick?: () => void;
    isTooltipActive: boolean;

    constructor(app: App, data: ApiDataType, wrapper: HTMLElement, isDragAndDropActive: boolean, clickHandler?: (id: string, name: string, domEl: Element) => void, isTooltipActive = true) {
        this.app = app;
        this.data = data;
        this.wrapper = wrapper;
        this.modal = new Modal(app);
        const handleClick = clickHandler ? () => clickHandler(data.id, data.name, this) : undefined;
        this.isTooltipActive = isTooltipActive;
        this.renderElement(isDragAndDropActive, handleClick);
    }

    setActiveStyles(isActive: boolean) {
        if(!this.elementWrapper) return;
        this.elementWrapper.classList.remove("element-wrapper--active");
        isActive && this.elementWrapper.classList.add("element-wrapper--active");
    }

    dragStartHandler(event: DragEvent): void {
        const target = event.target as HTMLElement;
        setTimeout(() => {
            target.classList.add('dragging');
            this.elements = [...document.querySelectorAll('.element-wrapper:not(.dragging)')] as unknown as HTMLElement[];
            this.elements.forEach(el => el.classList.add('element-wrapper-pointer'));
        }, 0);
        this.tooltip?.hide();

        event.dataTransfer!.setData('text/plain', target.id);
    }

    dragEndHandler(event: DragEvent): void {
        const target = event.target as HTMLElement;
        target.classList.remove('dragging');
        const oldPlaceholder = document.getElementById('element-placeholder');
        oldPlaceholder?.parentNode?.removeChild(oldPlaceholder);
        this.elements?.forEach(el => el.classList.remove('element-wrapper-pointer'));
        this.elements = undefined;
    }

    renderElement(isDragAndDropActive: boolean, clickHandler?: () => void) {
        const {createElement} = this.app;
        const {name, image} = this.data;
        const elementWrapper = createElement('div', 'element-wrapper', `element-wrapper-${name}`, this.wrapper);
        elementWrapper.draggable = true;
        !!clickHandler && elementWrapper.addEventListener('click', clickHandler);
        console.log('this.isTooltipActive', this.isTooltipActive )
        if(!!this.isTooltipActive) {
            this.tooltip = new Tooltip(this.app.root, elementWrapper, name, () => this.modal.open(name, this.data));
        }
        const elementImg = createElement('img', 'element-img', `element-img-${name}`, elementWrapper);
        elementImg.draggable = false;
        elementImg.src = image;
        if(isDragAndDropActive) {
            elementWrapper.addEventListener('dragstart', this.dragStartHandler.bind(this));
            elementWrapper.addEventListener('dragend', this.dragEndHandler.bind(this));
        } else {
            elementWrapper.draggable = false;
            elementWrapper.classList.add('element-wrapper--darker');
        }
        this.elementWrapper = elementWrapper;
    }
}