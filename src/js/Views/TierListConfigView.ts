import { App } from "../App";
import { ConfigElement } from "../Components/ConfigElement";
import { View } from "./View";


export class TierListConfigView extends View {
    input?: HTMLInputElement;
    contextInput?: HTMLInputElement;
    ytInput?: HTMLInputElement;
    listRef?: HTMLDivElement;
    listElements: ConfigElement[];

    constructor(app: App) {
        super(app);
        this.render();
        this.listElements = [];
    }

    removeAll() {
        if(!this.listRef) return;
        this.listRef.innerHTML = '';
        this.listElements = [];
    }

    addElement(name?: string, yt?: string, image?: string) {
        if(!this.listRef) return;
        this.listElements.push(new ConfigElement(this.app, this.listRef, this.getContext.bind(this), this.removeElement.bind(this), name, yt, image));
    }

    addElementsFromText() {
        const text = this.input?.value;
        if(!text || !this.input) return console.error('Text jest pusty')
        const parts = text.split(';');
        parts.forEach(part => this.addElement(part.trim()))
        this.input.value = '';
    }

    async generateAllImg() {
        this.app.showLoader();
        const promises = this.listElements.map(el => el.searchImage());
        await Promise.all(promises);
        this.app.hideLoader();
    }

    getContext() {
        if(!this.contextInput) return '';
        return this.contextInput.value;
    }

    removeElement(id: string) {
        this.listElements = this.listElements.filter(el => el.data.id !== id)
    }

    async generateYt() {
        const playlistURL = this.ytInput?.value;
        if(!playlistURL || !this.ytInput) return;
        this.ytInput.value = '';
        this.app.showLoader();
        // this.removeAll();
        const resp = await fetch(`http://localhost:7000/playlist?url=${playlistURL}`);
        const data = await resp.json();
        data.forEach((item: any) => this.addElement(item.title, item.url, item.thumbnail))
        this.app.hideLoader();
    }

    renderControlSection(container: HTMLDivElement) {
        const controlSection = this.createElement('main', 'control', 'control-section', container);
        const row1 = this.createElement('div', 'control__row', 'control-row-1', controlSection);
        const row2 = this.createElement('div', 'control__row', 'control-row-2', controlSection);
        const row3 = this.createElement('div', 'control__row', 'control-row-3', controlSection);
        this.input = this.app.createInput(row1, 'control-input', 'Elementy oddzielone przecinkami:');
        this.app.renderButton(row1, "Dodaj z tekstu", "control-multi-btn", this.addElementsFromText.bind(this));
        this.ytInput = this.app.createInput(row2, 'yt-input', 'Generuj z playlisty(url):');
        this.app.renderButton(row2, "Generuj", "control-yt-btn", this.generateYt.bind(this));
        this.contextInput = this.app.createInput(row3, 'context-input', 'Kontekst generowania obrazków:');
        this.app.renderButton(row3, "Generuj wszystkie obrazy", "control-generate-all-img", this.generateAllImg.bind(this));
        this.app.renderButton(row3, "Dodaj 1 element", "control-single-btn", () => this.addElement.bind(this)());
        this.app.renderButton(row3, "Usuń wszystko", "control-delete-all-btn", this.removeAll.bind(this));
        this.app.renderButton(row3, "Zapisz listę", "control-save-btn", this.handleSaveButton.bind(this));
    }

    handleSaveButton() {
        const data = this.listElements.map(el => el.data)
        this.app.setView('LIST', data);
    }
    render(): void {
        this.root?.replaceChildren();
        const container = this.createElement('div', 'config__container', 'config-container', this.root);
        this.renderControlSection(container);

        this.listRef = this.createElement('div', 'config__list', 'config-list', container);

    }
}