document.querySelector('.burger').addEventListener('click', function() {
        this.classList.toggle('open');
        document.querySelector('.nav-list').classList.toggle('nav-open');
        document.querySelector('.welcome-text-wrapper').classList.toggle('welcome-text-wrapper-open')
})