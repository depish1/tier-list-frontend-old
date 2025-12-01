const TOOLTIP_MARGIN = 0;
const TOOLTIP_HIDE_TIMEOUT = 50;
const TOOLTIP_SHOW_TIMEOUT = TOOLTIP_HIDE_TIMEOUT+50;

export class Tooltip {
    #id = 'single-tooltip';
    target: HTMLElement;
    tooltip: HTMLElement;
    handleTooltipClick: (event: MouseEvent) => void;
    isActive: boolean = false;
    content: string | HTMLElement = '';

    constructor(root: HTMLElement, target: HTMLElement, content: string | HTMLElement, tooltipClickHandler?: (event: MouseEvent) => void) {
        this.tooltip = this.getTooltip() || this.renderTooltip(root);
        this.tooltip.addEventListener('mouseenter', this.enterHandler.bind(this));
        this.tooltip.addEventListener('mouseleave', this.leaveHandler.bind(this));
        this.target = target;
        this.content = content;
        this.handleTooltipClick = this.getTooltipClickHandler(tooltipClickHandler)?.bind(this);
        this.target.addEventListener('mouseenter', this.enterHandler.bind(this));
        this.target.addEventListener('mouseleave', this.leaveHandler.bind(this));
    };

    calculatePosition() {
        const { top, left } = this.target.getBoundingClientRect();
        const { height, width } = this.tooltip.getBoundingClientRect();
        
        this.tooltip.style.top = `${top + window.scrollY - height-TOOLTIP_MARGIN}px`;
        this.tooltip.style.left = `${left + (this.target.offsetWidth/2 - width/2) }px`;
    }

    getTooltipClickHandler(tooltipClickHandler?:  (event: MouseEvent) => void) {
        return (event: MouseEvent ) => {
            event.stopPropagation();
            if(tooltipClickHandler) {
                this.hide();
                tooltipClickHandler(event);
            };
        }

    }

    tooltipEnterHandler(event: MouseEvent) {
        event.stopPropagation();
        !!window.TOOLTIP_HIDE_TIMEOUT_ID && clearTimeout(window.TOOLTIP_HIDE_TIMEOUT_ID);
    }

    enterHandler() {
        console.log('enter', this.content)
        if(!!this.isActive) {
            !!window.TOOLTIP_HIDE_TIMEOUT_ID && clearTimeout(window.TOOLTIP_HIDE_TIMEOUT_ID);
        } else if(!!window.TOOLTIP_HIDE_TIMEOUT_ID) {
            window.TOOLTIP_SHOW_TIMEOUT_ID && clearTimeout(window.TOOLTIP_SHOW_TIMEOUT_ID);
            window.TOOLTIP_SHOW_TIMEOUT_ID = setTimeout(this.enterHandler.bind(this), TOOLTIP_SHOW_TIMEOUT);
        } else {
            window.TOOLTIP_SHOW_TIMEOUT_ID && clearTimeout(window.TOOLTIP_SHOW_TIMEOUT_ID);
            this.show();
        }

    }
    
    leaveHandler() {
        window.TOOLTIP_HIDE_TIMEOUT_ID = setTimeout(this.hide.bind(this), TOOLTIP_HIDE_TIMEOUT);
    }

    show() {
        this.tooltip.replaceChildren(this.content);
        this.tooltip.classList.remove('none');
        this.isActive = true;
        this.calculatePosition();
        this.tooltip.addEventListener('click', this.handleTooltipClick);
    };

    hide() {
        this.tooltip.removeEventListener('click', this.handleTooltipClick);
        this.tooltip.classList.add('none');
        this.isActive = false;
        window.TOOLTIP_HIDE_TIMEOUT_ID = null;
    };

    getTooltip = () => document.getElementById(this.#id);

    renderTooltip(root: HTMLElement) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip none'
        tooltip.id = this.#id
        root.prepend(tooltip);
        return tooltip;
    };


}