const form = document.getElementById('registrationForm');

const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const address = document.getElementById('address');

function validateField(field, isValid) {
    if (isValid) {
        field.classList.remove('is-invalid');
    } else {
        field.classList.add('is-invalid');
    }
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let isFormValid = true;

    const nameRegex = /^[a-zA-Z\s]+$/;
    const isNameValid = nameRegex.test(fullName.value.trim()) && fullName.value.trim() !== "";
    validateField(fullName, isNameValid);
    if (!isNameValid) isFormValid = false;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(email.value.trim());
    validateField(email, isEmailValid);
    if (!isEmailValid) isFormValid = false;

    const passwordRegex = /^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/;
    const isPasswordValid = passwordRegex.test(password.value);
    validateField(password, isPasswordValid);
    if (!isPasswordValid) isFormValid = false;

    const isConfirmPasswordValid = confirmPassword.value === password.value;
    validateField(confirmPassword, isConfirmPasswordValid);
    if (!isConfirmPasswordValid) isFormValid = false;

    const isAddressValid = address.value.trim() !== "";
    validateField(address, isAddressValid);
    if (!isAddressValid) isFormValid = false;

    if (isFormValid) {
        alert('Form submitted successfully!');
        // form.submit();
    }
});