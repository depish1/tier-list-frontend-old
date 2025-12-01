import { App } from "../App";

export class View {
    app: App;
    root: HTMLElement;
    createElement: <K extends keyof HTMLElementTagNameMap>(element: K, cssClass?: string, id?: string, parent?: HTMLElement | null) => HTMLElementTagNameMap[K];

    constructor(app: App, replace = true) {
        this.app = app;
        this.root = app.root;
        this.createElement = app.createElement.bind(app);
        !!replace && app.root.replaceChildren();
    }

    render(): void {
        throw new Error("Method not implemented.");
    }
}