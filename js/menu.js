var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    }
});





 const themeToggle = document.getElementById('themeToggle');
        
       
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.className = savedTheme;

        
        function updateButton(theme) {
            if (theme === 'dark') {
                themeToggle.textContent = themeToggle.dataset.darkText;
            } else {
                themeToggle.textContent = themeToggle.dataset.lightText;
            }
        }

        
        updateButton(savedTheme);

       
        themeToggle.addEventListener('click', () => {
          
            const currentTheme = document.body.className;
            
            
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            
            document.body.className = newTheme;
            localStorage.setItem('theme', newTheme);
            
            
            updateButton(newTheme);
            
            console.log(`Тема переключена на: ${newTheme}`);
        });





const profileUser = document.querySelector('.fix5')

// Получаем данные из localStorage
const storedUser = localStorage.getItem('currentUser')
let userName = null

if (storedUser) {
    try {
        userName = JSON.parse(storedUser)
    } catch (e) {
        console.error('Ошибка парсинга JSON:', e)
    }
}

// Проверяем, есть ли пользователь и его имя
if (userName && userName.firstName) {
    profileUser.innerHTML = `<p>👤${userName.firstName}</p>`
} else {
    profileUser.innerHTML = `<p class="gost">Гость</p>`
}

const imageHome = document.querySelector('.img1')

imageHome.addEventListener('click', () => {
    window.location.href = "menu.html"
})