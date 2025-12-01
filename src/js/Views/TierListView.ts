import { App } from "../App";
import { MenuConfigType, tiersConfig } from "../config";
import { Element } from "../Components/Element";
import { View } from "./View";
import { TierItem } from "../Components/TierItem";
import { TierListBasket } from "../Components/TierListBasket";
import { DataType, ApiDataType } from "../types";
import { ConfigElement } from "../Components/ConfigElement";

export class TierListView extends View{
    // config: MenuConfigType;
    apiData: ApiDataType[];
    data: DataType[] =[];
    tierList?: HTMLElement;
    newElement?: ConfigElement
    
    constructor(app: App, apiData: ApiDataType[], config?: MenuConfigType) {
        super(app)
        // this.config = config;
        this.apiData = apiData;
        this.render();

        document.addEventListener('dragover', (event) => {
            event.preventDefault();
            const threshold = 50;
            const scrollSpeed = 16;
    
            if (event.clientY < threshold) {
                window.scrollBy(0, -scrollSpeed);
            } else if (event.clientY > window.innerHeight - threshold) {
                window.scrollBy(0, scrollSpeed);
            }
        });
    }

    async renderElements(container: HTMLElement) {
        const wrapper = this.createElement('div', 'elements-wrapper', 'elements-wrapper', container);
        this.data = this.apiData.map((item, ) => ({
            item, element: new Element(this.app, item, wrapper, true)
        }));
    };

    renderTierList(container: HTMLElement) {
        this.tierList = this.createElement('ul', 'tier-list', 'tier-list', container);
        for (const config of tiersConfig) {
            new TierItem(this.app, config, this.tierList)
        }
    }

    addTier() {
        if(!this.tierList) return;
        new TierItem(this.app, {name: 'Nowy', color: '#FFFFFF'}, this.tierList)
    }

    handleBack() {
        location.reload();
    }

    handleAddEl() {
        const basket = document.getElementById('elements-wrapper-basket');
        if(!this.newElement || !basket) return;
        console.log('this.newElement.data', this.newElement.data)
        new Element(this.app, this.newElement.data, basket, true);
        this.newElement.clearData();

    }

    render() {
        const container = this.createElement('div', 'tier-list-container', 'tier-list-container', this.root);
        const title = this.createElement('h1', 'tier-list-title', 'tier-list-title', container);
        const buttons = this.createElement('div', 'tier-nav-buttons', 'tier-nav-buttons', container);
        title.textContent = "Tier List";
        this.app.renderButton(buttons, "Dodaj Tier", "el-add-tier", this.addTier.bind(this));
        this.app.renderButton(buttons, "Wróć", "el-back-tier", this.handleBack.bind(this));
        const addElementWrapper = this.createElement('div', 'add-el-wrapper', 'add-el-wrapper', buttons);
        this.newElement = new ConfigElement(this.app, addElementWrapper, () => '');
        this.app.renderButton(addElementWrapper, "Dodaj Element", "el-add-tier", this.handleAddEl.bind(this));
        this.renderTierList(container);
        new TierListBasket(this.app, this.apiData, container, true);
    }
}