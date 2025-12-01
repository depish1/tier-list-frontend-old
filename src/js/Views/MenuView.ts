import { App } from "../App";
import { menuConfig } from "../config";
import { View } from "./View";


export class MenuView extends View {
    constructor(app: App) {
        super(app);
        this.render();
    }

    menuButtonHandler(event: Event): void {
        const target = event.target as HTMLElement;
        const id = target.id.split('-')[0];
        const config = menuConfig.find(config => config.id === id);
        if(!config) return;
        this.app.setView('FILTERS', [],config);

    }

    render(): void {
        this.root?.replaceChildren();
        const container = this.createElement('div', 'menu__container', 'menu-container', this.root);
        const menu = this.createElement('div', 'menu', 'menu', container);
        const bindedHandler = this.menuButtonHandler.bind(this);

        for(const config of menuConfig) {
            const menuItem = this.createElement('button', 'menu__item', `${config.id}-menu-item`, menu);
            menuItem.innerText = config.label;
            menuItem.addEventListener('click', bindedHandler);
        };
    }
}