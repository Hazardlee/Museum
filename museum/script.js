document.querySelector('.burger').addEventListener('click', function() {
        this.classList.toggle('open');
        document.querySelector('.nav-list').classList.toggle('nav-open')
})