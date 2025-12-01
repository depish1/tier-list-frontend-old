import { App } from "../App";
import { TiersConfigType } from "../config";
import { Dropzone } from "./Dropzone";
import { nanoid } from 'nanoid';

export class TierItem extends Dropzone {
    config: TiersConfigType;
    id: string;
    tierHeading?: HTMLParagraphElement;
    tierItem?: HTMLLIElement;
    field?: HTMLDivElement;

    constructor(app: App, config: TiersConfigType, wrapper: HTMLElement) {
        super(app);
        this.config = config;
        this.renderElement(wrapper);
        this.id = nanoid();
    }

    handleColorChange(event: Event) {
        const target = event.target as HTMLInputElement;
        if(!event.target || !this.tierHeading) return;
        this.tierHeading.style.backgroundColor = target.value;
    }

    handleDelete() {
        this.tierItem?.classList.add('hidden');

        const basket = document.getElementById('elements-wrapper-basket');
        while (this.field?.firstChild) {
            basket?.appendChild(this.field?.firstChild);
          }
        setTimeout(() => {
            this.tierItem?.remove()
    }, 200)
    }

    renderElement(wrapper: HTMLElement) {
        const {createElement} = this.app;
        const {name, color} = this.config;
        this.tierItem = createElement('li', 'tier-section', `tier-section-${this.id}`, wrapper);
        const colorInput = createElement('input', 'tier-color', `tier-color-${this.id}`, this.tierItem);
        colorInput.type = "color";
        colorInput.value = color;
        colorInput.addEventListener('change', (e) => this.handleColorChange.bind(this)(e));
        const deleteWrapper = createElement('div', 'tier-delete-wrapper', `tier-delete-wrapper-${this.id}`, this.tierItem);
        this.app.renderButton(deleteWrapper, "Usuń", "control-delete-btn", this.handleDelete.bind(this));
        this.tierHeading = createElement('p', 'tier-heading', `tier-heading-${this.id}`, this.tierItem);
        this.tierHeading.contentEditable = "true";
        this.tierHeading.style.backgroundColor = color;
        this.tierHeading.textContent = name;
        this.field = createElement('div', 'tier-field', `tier-field-${this.id}`, this.tierItem);
        this.field.addEventListener('drop', this.dropHandler.bind(this));
        this.field.addEventListener('dragover', this.dragoverHandler.bind(this));
        this.field.addEventListener('dragenter', this.dragenterHandler.bind(this));
        this.field.addEventListener('dragleave', this.dragleaveHandler.bind(this));
    };
};