import {menuConfig, MenuConfigType} from './config';
import { ApiDataType } from './types';
import { FiltersView } from './Views/FiltersView';
import { MenuView } from './Views/MenuView';
import { TierListConfigView } from './Views/TierListConfigView';
import { TierListView } from './Views/TierListView';
import { View } from './Views/View';

export class App {
    root = document.getElementById('app') as HTMLElement;
    activeView:  View = new MenuView(this);

    constructor() {
        this.setView('CONFIG');
    }

    createElement<K extends keyof HTMLElementTagNameMap>(element: K, cssClass?: string, id?: string, parent?: HTMLElement | null): HTMLElementTagNameMap[K] {
        const el = document.createElement(element);
        el.className = cssClass || el.className;
        el.id = id || el.id;
        !!parent &&  parent.appendChild(el);

        return el;
    }

    showLoader() {
        console.log(`document.getElementById('overlay')`, document.getElementById('overlay'))
        document.querySelector('.overlay')?.classList.remove('none');
    }
    hideLoader() {
        document.querySelector('.overlay')?.classList.add('none');
    }

    menuButtonHandler(event: Event): void {
        const target = event.target as HTMLElement;
        const id = target.id.split('-')[0];
        const config = menuConfig.find(config => config.id === id);
        if(!config) return;
    }

    createInput(parent: HTMLElement, id: string, label: string) {
        const inputWrapper = this.createElement('div', 'input__wrapper', `input-wrapper-${id}`, parent);
        const inputId = `input-input-${id}`
        const labelRef = this.createElement('label', 'input__label', `input-label-${id}`, inputWrapper);
        labelRef.htmlFor = inputId;
        labelRef.textContent = label;
        const input = this.createElement('input', 'input__input', inputId, inputWrapper);
        return input;
    }

    renderButton(parent: HTMLElement, label: string, id: string, clickHandler: (event: MouseEvent) => void) {
        const button = this.createElement('button', 'control__button', id, parent);
        button.innerText = label;
        button.addEventListener('click', clickHandler);
        return button;
    }

    setView(viewName: string, data?: ApiDataType[], viewData?: MenuConfigType, ) {
        switch(viewName) {
            case 'MENU':
                this.activeView = new MenuView(this);
                break;
            case 'CONFIG':
                this.activeView = new TierListConfigView(this);
                break;
            case 'LIST':
                // if(!viewData) throw new Error('No tier list config');
                this.activeView = new TierListView(this, data || [], );
                break;
            case 'FILTERS':
                if(!viewData) throw new Error('No tier list config');
                this.activeView = new FiltersView(this, viewData);
                break;
            default:
                throw new Error('Invalid key');
        }
    }


}