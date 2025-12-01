import { App } from "../App";
import { ApiDataType } from "../types";

export class Modal {

    createElement: <K extends keyof HTMLElementTagNameMap>(element: K, cssClass?: string, id?: string, parent?: HTMLElement | null) => HTMLElementTagNameMap[K];
    app: App;
    modal: HTMLElement | null;

    constructor(app: App) {
        this.app = app;
        this.modal = null
        this.createElement = app.createElement;
    };

    close() {
        this.modal?.parentNode?.removeChild(this.modal);
    };

    createYtPlayer(yt: string, parent: HTMLElement) {
        const videoId = new URL(yt).searchParams.get('v');
        const iframe = document.createElement('iframe');
        iframe.width = "800";
        iframe.height = "450";
        iframe.src = `https://www.youtube.com/embed/${videoId}`;
        iframe.title = "YouTube video player";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        parent.appendChild(iframe)
    }

    open(headline: string, content: ApiDataType) {
        const overlay = document.querySelector('#modal-overlay') as HTMLElement ||  this.createElement('div', 'modal-overlay', `modal-overlay`, this.app.root) ;
        overlay.textContent = '';
        const modalWrapper= this.createElement('div', 'modal-wrapper', `modal-wrapper`, overlay);
        const modalHeadline= this.createElement('div', 'modal-headline', `modal-headline`, modalWrapper);
        modalHeadline.textContent = headline;
        !!content.yt && this.createYtPlayer(content.yt, modalWrapper)
        const modalButton= this.createElement('button', 'modal-button', `modal-button`, modalWrapper);
        modalButton.textContent = 'Zamknij';
        modalButton.addEventListener('click', this.close.bind(this));

        this.app.root.prepend(overlay);
        this.modal = overlay;
    };
}