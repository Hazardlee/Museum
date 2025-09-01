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


const welcomeSec = document.querySelector('.welcome-img-wrapper')

let startX = 0;
let endX = 0;

welcomeSec.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
});

welcomeSec.addEventListener('touchend', e => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

function handleSwipe() {
  let diffX = endX - startX;
  if (Math.abs(diffX) > 20) {
    if (diffX > 0) {
      prevSlide();
    } else {
      nextSlide();
    }
  }
}

let isDragging = false;
let dragStartX = 0;
let dragEndX = 0;

welcomeSec.addEventListener('mousedown', e => {
  if (e.target.closest('.welcome-img-wrapper')) {
    e.preventDefault();
    document.body.style.userSelect = 'none';
    isDragging = true;
    dragStartX = e.clientX;
  }
});

welcomeSec.addEventListener('mouseup', e => {
  if (!isDragging) return;
  document.body.style.userSelect = '';
  isDragging = false;
  dragEndX = e.clientX;
  handleDrag();
});

welcomeSec.addEventListener('mouseleave', e => {
  if (isDragging) {
    isDragging = false;
    document.body.style.userSelect = '';
  }
});

function handleDrag() {
  const diffX = dragEndX - dragStartX;

  if (Math.abs(diffX) > 50) {
    if (diffX > 0) {
      prevSlide();
    } else {
      nextSlide();
    }
  }
}