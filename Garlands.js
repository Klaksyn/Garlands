class Garlands {
    constructor(countGarlands = 15, startDecDay, endJanDay) {
        this.countGarlands = countGarlands;
        this.element = null;

        this.startDecDay = startDecDay;
        this.endJanDay = endJanDay;

        const today = new Date();
        this.month = today.getMonth();
        this.day = today.getDate();
    }

    show() {
        if (this.element) return;

        const isDecActive = this.month === 11 && this.day >= this.startDecDay;
        const isJanActive = this.month === 0 && this.day <= this.endJanDay;

        if (isDecActive || isJanActive) {
            this.element = document.createElement('ul');
            this.element.className = 'garland';
            this.element.innerHTML = '<li></li>'.repeat(this.countGarlands);
            document.body.prepend(this.element);
        }
    }

    hide() {
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
    }
}
