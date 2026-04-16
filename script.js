const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const loginBtnSubmit = document.querySelector('.form-box.login .btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})

// Login authentication
loginBtnSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    
    const username = document.querySelector('.form-box.login input[type="text"]').value.trim();
    const password = document.querySelector('.form-box.login input[type="password"]').value.trim();
    
    const validUsername = 'MIPA';
    const validPassword = '123';
    
    if (username === validUsername && password === validPassword) {
        localStorage.setItem('loggedIn', 'true');
        alert('Login berhasil! Selamat datang di Portal TWELVSCENCE');
        window.location.href = 'index.html';
    } else {
        alert('Username atau password salah! Gunakan: MIPA / 123');
    }
});
