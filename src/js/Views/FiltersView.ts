import { App } from "../App";
import { TierListBasket,  } from "../Components/TierListBasket";
import { Element,  } from "../Components/Element";
import { MenuConfigType } from "../config";
import { DataColector } from "../DataColector/DataColectorStrategy";
import { ApiDataType } from "../types";
import { View } from "./View";

type SelectedElement = {
    id: string;
    domEl: Element,
    name: string;
}


export class FiltersView extends View {
    config: MenuConfigType;
    data: ApiDataType[] = [];
    selectedElements: SelectedElement[] = [];

    constructor(app: App, config: MenuConfigType) {
        super(app);
        this.config = config;
        this.render();
    }

    elementClickHandler(id: string, name: string, domEl: Element): void {
        const index = this.selectedElements.findIndex(el => el.id === id);
        if (index > -1) {
            this.selectedElements.splice(index, 1);
            domEl.setActiveStyles(false);
        } else {
            this.selectedElements.push({ id, domEl, name });
            domEl.setActiveStyles(true);
        }
    }

    async render() {
        const container = this.createElement('div', 'tier-list-container', 'tier-list-container', this.root);
        container.style.width = '1000px';
        const title = this.createElement('h1', 'tier-list-title', 'tier-list-title', container);
        const button = this.createElement('button', 'menu__item', `start-button`, container);
        button.innerText = 'Start';
        button.addEventListener('click', this.start.bind(this));
        const button2 = this.createElement('button', 'menu__item', `check-all-button`, container);
        button2.innerText = 'Zaznacz wszystko';
        button2.addEventListener('click', this.checkAll.bind(this));
        title.textContent = "Wybór elementów do tier listy";
        this.data = await DataColector.getData(this.config.id);
        new TierListBasket(this.app, this.data, container, false, this.elementClickHandler.bind(this));
    }

    start() {
        const data = this.data.filter(el => this.selectedElements.find(selectedEl => selectedEl.id === el.id));
        this.app.setView('LIST', data, this.config, );
    }
    checkAll() {
        this.app.setView('LIST', this.data, this.config, );
    }
};