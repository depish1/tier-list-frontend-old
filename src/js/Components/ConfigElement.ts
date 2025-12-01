import { App } from "../App";
import { ApiDataType } from "../types";
import { View } from "../Views/View";
import { nanoid } from 'nanoid';

export class ConfigElement  extends View {
    parent: HTMLElement;
    data: ApiDataType;
    listEl?: HTMLElement;
    nameInput?: HTMLInputElement;
    ytInput?: HTMLInputElement;
    img?: HTMLImageElement;
    getContext: () => string;
    removeInParent?: (id: string) => void;

    constructor(app: App, parent: HTMLElement, getContext: () => string, removeInParent?: (id: string) => void,   name = '', yt = '', image = '') {
        super(app, false);
        this.parent = parent;
        this.data = {id: nanoid(), name, image, yt};
        this.getContext = getContext;
        this.removeInParent = removeInParent;
        this.render();
    }

    clearData() {
        this.data = {id: nanoid(), name: '', image: '', yt: ''};
        if(!!this.img) {
            this.img.src = '';
            
        };
        if(!!this.nameInput) {
            this.nameInput.value = '';
            
        };
        if(!!this.ytInput) {
            this.ytInput.value = '';
            
        };
    }

    async searchImage() {
        const query = this.nameInput?.value;
        const context = this.getContext();
        if(!query) return console.error('Query jest puste')
        if(!!this.img) {
            this.img.src = '';
        };
        let url = `http://localhost:7000/image?query=${query}`;
        if(!!context) {
            url += `&queryHelper=${context}`
        }
        const resp = await fetch(url);
        const blob = await resp.blob();
        const imageUrl = URL.createObjectURL(blob);
        if(!!this.img) {
            this.img.src = imageUrl;
            this.data.image = imageUrl;
        }
    }

    async searchThumbnail() {
        const ytUrl = this.ytInput?.value;
        if(!ytUrl) return console.error('ytUrl jest puste')
        if(!!this.img) {
            this.img.src = '';
        };
        let url = `http://localhost:7000/movie?url=${ytUrl}`;
        const resp = await fetch(url);
        const blob = await resp.blob();
        const imageUrl = URL.createObjectURL(blob);
        if(!!this.img) {
            this.img.src = imageUrl;
            this.data.image = imageUrl;
        }
    }



    async handleSearchImg() {
        this.app.showLoader();
        await this.searchImage();
        this.app.hideLoader();
    }

    async handleSearchThumbnail() {
        this.app.showLoader();
        await this.searchThumbnail();
        this.app.hideLoader();
    }

    handleRemove() {
        this.listEl?.remove();
        this.removeInParent?.(this.data.id)
    }

    handleNameInput(e: Event) {
        const target = e.target as HTMLInputElement;
        this.data.name = target.value;
    }
    handleYtInput(e: Event) {
        const target = e.target as HTMLInputElement;
        this.data.yt = target.value;
    }

    render() {
        this.listEl = this.createElement('li', 'config__el', `configEl-${this.data.id}`, this.parent);
        const imgWrapper = this.createElement('div', 'element-wrapper config__img', `image-wrapper-${this.data.id}`, this.listEl);
        imgWrapper.style.pointerEvents = 'none';
        this.img = this.createElement('img', 'element-img', `el-img-${this.data.id}`, imgWrapper);
        this.img.src = this.data.image;
        const buttonsWrapper = this.createElement('div', 'el__div-wrapper', `el-wrapper-${this.data.id}`, this.listEl );
        this.nameInput = this.app.createInput(buttonsWrapper, `el-input-${this.data.id}`, 'Nazwa');
        this.nameInput.value = this.data.name;
        this.nameInput?.addEventListener('input', this.handleNameInput.bind(this));
        const ytRow = this.createElement('div', 'control__row-wrapper', `el-ytWrapper-${this.data.id}`, buttonsWrapper );
        this.ytInput = this.app.createInput(ytRow, `el-ytinput-${this.data.id}`, 'YT');
        this.ytInput.value = this.data.yt;
        this.ytInput?.addEventListener('input', this.handleYtInput.bind(this));
        this.app.renderButton(ytRow, "Wyszukaj miniaturkę", "el-search-thumbnail-btn", this.handleSearchThumbnail.bind(this));
        this.app.renderButton(buttonsWrapper, "Wyszukaj obrazek", "el-search-img-btn", this.handleSearchImg.bind(this));
        this.app.renderButton(buttonsWrapper, "Usuń", "el-remove-btn", this.handleRemove.bind(this));
        

        
    }
}