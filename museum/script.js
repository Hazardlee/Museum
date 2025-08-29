document.querySelector('.burger').addEventListener('click', function () {
        this.classList.toggle('open');
        document.querySelector('.nav-list').classList.toggle('nav-open');
        document.querySelector('.welcome-text-wrapper').classList.toggle('welcome-text-wrapper-open')
})

const arrow_left = document.querySelector('.arrow-left.arrow')
const arrow_right = document.querySelector('.arrow-right.arrow')
const slides = document.querySelectorAll('.welcome-slide')
const blocks = document.querySelectorAll('.carousel-block')
const digits = document.querySelector('.slider-digits')

let index = 0

const activeSlide = (index) => {
        for (let slide of slides) {
                slide.classList.remove('active')
        } slides[index].classList.add('active')
}

const activeBlock = (index) => {
        for (let block of blocks) {
                block.classList.remove('active')
        } blocks[index].classList.add('active')
}

const nextSlide = () => {
        if (index == slides.length - 1) {
                index = 0
        } else {
                index++
        } activeSlide(index)
        activeBlock(index)
        digits.textContent = `0${index+1} | 05`
}


const prevSlide = () => {
        if (index == 0) {
                index = slides.length - 1
        } else {
                index--
        } activeSlide(index);
        activeBlock(index)
        digits.textContent = `0${index+1} | 05`
}

blocks.forEach((item, indexBlock) => {
        item.addEventListener('click', () => {
                index = indexBlock
                activeSlide(index)
                activeBlock(index)
                digits.textContent = `0${index+1} | 05`
        })
})

arrow_right.addEventListener('click', nextSlide);
arrow_left.addEventListener('click', prevSlide);