const button = document.getElementById("download");
const result = document.getElementById("result");
// Отримую дані після натискання на кнопку
button.addEventListener("click", function () {
    button.disabled = true;
    result.textContent = "Завантаження інформації...";

    fetch("https://randomuser.me/api/")
        .then(response => {
            // Перевіряю успішність запиту
            if (!response.ok) {
                throw new Error("Помилка отримання даних");
            }
            return response.json();
        })
        .then(data => {
            // Отримую першого користувача з масиву
            const user = data.results[0];
            result.innerHTML = `
                <img src="${user.picture.large}" alt="Фото користувача">
                <div class="user-info">
                    <p><b>Місто:</b> ${user.location.city}</p>
                    <p><b>Ім'я та прізвище:</b> ${user.name.first} ${user.name.last}</p>
                    <p><b>Мобільний телефон:</b> ${user.cell}</p>
                    <p><b>Контактний телефон:</b> ${user.phone}</p>
                </div>
            `;
        })
        .catch(error => {
            // Виводжу повідомлення у разі помилки
            result.innerHTML = '<p class="error">Не вдалося завантажити інформацію.</p>';
            console.error(error);
        })
        .finally(() => {
            button.disabled = false;
        });
});