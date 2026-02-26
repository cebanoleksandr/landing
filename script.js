// Функції для Pop-up
function openPopup(title) {
    document.getElementById('popupTitle').innerText = title;
    document.getElementById('popup').style.display = 'block';
}

function closePopup() {
    document.getElementById('popup').style.display = 'none';
}

// Закриття при кліку поза вікном
window.onclick = function(event) {
    let modal = document.getElementById('popup');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Валідація та GET-запит
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if(name && email.includes('@') && message) {
        // Формуємо параметри для GET запиту
        const params = new URLSearchParams({
            user: name,
            contact: email,
            msg: message
        });

        // Імітація відправки
        fetch(`https://jsonplaceholder.typicode.com/posts?${params.toString()}`)
            .then(response => {
                if(response.ok) {
                    alert('Дякуємо! Ваше повідомлення відправлено (GET запит успішний).');
                    this.reset();
                }
            })
            .catch(err => console.error('Помилка:', err));
    } else {
        alert('Будь ласка, заповніть всі поля коректно.');
    }
});

const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
}

backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
