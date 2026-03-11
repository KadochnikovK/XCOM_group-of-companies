const cards = document.querySelectorAll('.card')

cards.forEach(card => {
    card.addEventListener('click', () => {
        const contents = card.querySelectorAll('.card__content')
        contents.forEach(content => {
            content.classList.toggle('card__content--active');
        })
    })
})