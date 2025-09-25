const form = document.querySelector('form');
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    errorMessage.textContent = '';

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    let errors = [];

   
    if (!validateEmail(email)) {
        errors.push('Please enter a valid email address.');
    }

    
    if (password.length < 6) {
        errors.push('Password must be at least 6 characters long.');
    }

    if (errors.length > 0) {
        errorMessage.textContent = errors.join(' ');
    } else {
      
        console.log('Form submitted successfully with:', { email, password });
        form.submit(); 
    }
})