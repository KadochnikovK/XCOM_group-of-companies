function updatePseudoElementsHeight() {
    const aboutSection = document.querySelector('.about__content');
    if (!aboutSection) return;

    const items = aboutSection.querySelectorAll('.about__item');
    const contentHeight = aboutSection.offsetHeight;

    items.forEach(item => {
        const itemHeight = item.offsetHeight;
        const pseudoHeight = (contentHeight / 2.3) - itemHeight;


        const style = window.getComputedStyle(item);


        if (pseudoHeight > 0) {

            if (item.matches('.about__item--1, .about__item--2, .about__item--3, .about__item--5, .about__item--6')) {
                const styleTag = document.createElement('style');
                styleTag.textContent = `
                    .about__item--${Array.from(item.classList)
                        .find(cls => cls.includes('about__item--'))
                        .split('--')[1]}::after {
                        height: ${pseudoHeight}px !important;
                    }
                `;
                document.head.appendChild(styleTag);
            }
        }
    });
}

function updateBackBlockSize() {
    setTimeout(() => {
        const logo = document.querySelector('.about__logo');
        const backBlock = document.querySelector('.about__back');

        if (logo && backBlock) {
            const logoWidth = logo.offsetWidth;
            const logoHeight = logo.offsetHeight;

            console.log(logoHeight)

            // Вычисляем размеры на 5% больше
            const backWidth = logoWidth + 20;
            const backHeight = logoHeight + 20;

            // Устанавливаем размеры для back блока
            backBlock.style.width = `${backWidth}px`;
            backBlock.style.height = `${backHeight}px`;
        }
    }, 100)

}

document.addEventListener('DOMContentLoaded', async () => {
    updatePseudoElementsHeight();
    updateBackBlockSize();
});

window.addEventListener('resize', () => {
    document.querySelectorAll('style[data-pseudo-height]').forEach(style => style.remove());
    updatePseudoElementsHeight();
    updateBackBlockSize();
});