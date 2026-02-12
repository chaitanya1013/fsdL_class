// Form Elements
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');
const submitBtn = document.querySelector('.submit-btn');
const successMessage = document.getElementById('successMessage');

// Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

togglePassword.addEventListener('click', () => {
    togglePasswordVisibility(passwordInput, togglePassword);
});

toggleConfirmPassword.addEventListener('click', () => {
    togglePasswordVisibility(confirmPasswordInput, toggleConfirmPassword);
});

function togglePasswordVisibility(input, button) {
    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '🙈';
    } else {
        input.type = 'password';
        button.textContent = '👁️';
    }
}

// Real-time Validation Event Listeners
nameInput.addEventListener('blur', validateName);
nameInput.addEventListener('input', validateName);

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', validateEmail);

ageInput.addEventListener('blur', validateAge);
ageInput.addEventListener('input', validateAge);

usernameInput.addEventListener('blur', validateUsername);
usernameInput.addEventListener('input', validateUsername);

passwordInput.addEventListener('input', validatePassword);
passwordInput.addEventListener('blur', validatePassword);

confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

termsCheckbox.addEventListener('change', validateTerms);

// Form Submit
form.addEventListener('submit', handleSubmit);

// Validation Functions
function validateName() {
    const value = nameInput.value.trim();
    const errorElement = document.getElementById('nameError');

    if (!value) {
        setError(nameInput, errorElement, 'Full name is required');
        return false;
    }

    if (value.length < 2) {
        setError(nameInput, errorElement, 'Name must be at least 2 characters long');
        return false;
    }

    if (!/^[a-zA-Z\s]+$/.test(value)) {
        setError(nameInput, errorElement, 'Name can only contain letters and spaces');
        return false;
    }

    clearError(nameInput, errorElement);
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const errorElement = document.getElementById('emailError');

    if (!value) {
        setError(emailInput, errorElement, 'Email is required');
        return false;
    }

    // Regex for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
        setError(emailInput, errorElement, 'Please enter a valid email address');
        return false;
    }

    clearError(emailInput, errorElement);
    return true;
}

function validateAge() {
    const value = ageInput.value.trim();
    const errorElement = document.getElementById('ageError');

    if (!value) {
        setError(ageInput, errorElement, 'Age is required');
        return false;
    }

    const age = parseInt(value);

    if (isNaN(age)) {
        setError(ageInput, errorElement, 'Please enter a valid age');
        return false;
    }

    if (age < 13) {
        setError(ageInput, errorElement, 'You must be at least 13 years old');
        return false;
    }

    if (age > 120) {
        setError(ageInput, errorElement, 'Please enter a valid age');
        return false;
    }

    clearError(ageInput, errorElement);
    return true;
}

function validateUsername() {
    const value = usernameInput.value.trim();
    const errorElement = document.getElementById('usernameError');
    const hint = document.getElementById('usernameHint');

    if (!value) {
        setError(usernameInput, errorElement, 'Username is required');
        hint.style.display = 'block';
        return false;
    }

    if (value.length < 3) {
        setError(usernameInput, errorElement, 'Username must be at least 3 characters long');
        hint.style.display = 'block';
        return false;
    }

    // Username can contain letters, numbers, underscores, and hyphens
    if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
        setError(usernameInput, errorElement, 'Username can only contain letters, numbers, underscores, and hyphens');
        hint.style.display = 'block';
        return false;
    }

    clearError(usernameInput, errorElement);
    hint.style.display = 'none';
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    const errorElement = document.getElementById('passwordError');
    const strengthContainer = document.querySelector('.password-strength');
    const requirementsContainer = document.querySelector('.password-requirements');

    // Show containers when user starts typing
    if (value.length > 0) {
        strengthContainer.classList.add('show');
        requirementsContainer.classList.add('show');
    } else {
        strengthContainer.classList.remove('show');
        requirementsContainer.classList.remove('show');
        clearError(passwordInput, errorElement);
        return false;
    }

    let isValid = true;
    let strength = 0;

    // Check length (minimum 8 characters)
    const lengthCheck = value.length >= 8;
    updateRequirement('checkLength', lengthCheck);
    if (lengthCheck) strength++;

    // Check uppercase
    const uppercaseCheck = /[A-Z]/.test(value);
    updateRequirement('checkUppercase', uppercaseCheck);
    if (uppercaseCheck) strength++;

    // Check lowercase
    const lowercaseCheck = /[a-z]/.test(value);
    updateRequirement('checkLowercase', lowercaseCheck);
    if (lowercaseCheck) strength++;

    // Check special characters
    const specialCheck = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value);
    updateRequirement('checkSpecial', specialCheck);
    if (specialCheck) strength++;

    // Check number
    const numberCheck = /[0-9]/.test(value);
    updateRequirement('checkNumber', numberCheck);
    if (numberCheck) strength++;

    // Update strength indicator
    updateStrengthIndicator(strength);

    // All requirements must be met
    if (!lengthCheck || !uppercaseCheck || !lowercaseCheck || !specialCheck || !numberCheck) {
        isValid = false;
    }

    // Show error if any requirement is not met
    if (!isValid && value.length > 0) {
        setError(passwordInput, errorElement, 'Password does not meet all requirements');
        return false;
    }

    clearError(passwordInput, errorElement);
    return isValid;
}

function validateConfirmPassword() {
    const passwordValue = passwordInput.value;
    const confirmValue = confirmPasswordInput.value;
    const errorElement = document.getElementById('confirmPasswordError');

    if (!confirmValue) {
        setError(confirmPasswordInput, errorElement, 'Please confirm your password');
        return false;
    }

    if (passwordValue !== confirmValue) {
        setError(confirmPasswordInput, errorElement, 'Passwords do not match');
        return false;
    }

    clearError(confirmPasswordInput, errorElement);
    return true;
}

function validateTerms() {
    const errorElement = document.getElementById('termsError');

    if (!termsCheckbox.checked) {
        setError(termsCheckbox, errorElement, 'You must accept the terms and conditions');
        return false;
    }

    clearError(termsCheckbox, errorElement);
    return true;
}

// Helper Functions
function setError(input, errorElement, message) {
    input.classList.remove('success');
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearError(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

function updateRequirement(elementId, isMet) {
    const element = document.getElementById(elementId);
    if (isMet) {
        element.classList.add('met');
        element.textContent = '✓';
    } else {
        element.classList.remove('met');
        element.textContent = '✗';
    }
}

function updateStrengthIndicator(strength) {
    const fillElement = document.getElementById('strengthFill');
    const textElement = document.getElementById('strengthText');

    // Remove previous classes
    fillElement.classList.remove('weak', 'fair', 'good', 'strong');
    textElement.classList.remove('weak', 'fair', 'good', 'strong');

    if (strength <= 1) {
        fillElement.classList.add('weak');
        textElement.classList.add('weak');
        textElement.textContent = 'Weak';
    } else if (strength === 2 || strength === 3) {
        fillElement.classList.add('fair');
        textElement.classList.add('fair');
        textElement.textContent = 'Fair';
    } else if (strength === 4) {
        fillElement.classList.add('good');
        textElement.classList.add('good');
        textElement.textContent = 'Good';
    } else if (strength === 5) {
        fillElement.classList.add('strong');
        textElement.classList.add('strong');
        textElement.textContent = 'Strong';
    }
}

// Form Submit Handler
function handleSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isAgeValid = validateAge();
    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    // If all validations pass
    if (
        isNameValid &&
        isEmailValid &&
        isAgeValid &&
        isUsernameValid &&
        isPasswordValid &&
        isConfirmPasswordValid &&
        isTermsValid
    ) {
        submitForm();
    } else {
        // Scroll to first error
        scrollToFirstError();
    }
}

function submitForm() {
    // Disable button and show loader
    submitBtn.disabled = true;
    const loader = document.getElementById('btnLoader');
    const btnText = submitBtn.querySelector('span:first-child');
    loader.classList.add('show');
    btnText.textContent = 'Creating Account...';

    // Collect form data
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: ageInput.value.trim(),
        username: usernameInput.value.trim(),
        password: passwordInput.value,
        confirmPassword: confirmPasswordInput.value,
        terms: termsCheckbox.checked,
        timestamp: new Date().toISOString()
    };

    // Simulate API call with timeout
    setTimeout(() => {
        // Log form data (in real scenario, send to server)
        console.log('Form Data Submitted:', formData);

        // Show success message
        showSuccessMessage();

        // Reset form
        form.reset();
        clearAllErrors();

        // Re-enable button
        loader.classList.remove('show');
        btnText.textContent = 'Create Account';
        submitBtn.disabled = false;

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }, 2000); // Simulated 2-second delay
}

function showSuccessMessage() {
    successMessage.classList.add('show');
    // Scroll to success message
    setTimeout(() => {
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });

    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
}

function scrollToFirstError() {
    const firstError = document.querySelector('.error-message.show');
    if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Password visibility on confirm password match
confirmPasswordInput.addEventListener('input', () => {
    if (passwordInput.value === confirmPasswordInput.value && passwordInput.value !== '') {
        confirmPasswordInput.classList.add('success');
    } else if (confirmPasswordInput.value !== '') {
        confirmPasswordInput.classList.remove('success');
    }
});

// Real-time password match indicator
passwordInput.addEventListener('input', () => {
    if (confirmPasswordInput.value && passwordInput.value === confirmPasswordInput.value) {
        confirmPasswordInput.classList.add('success');
    } else if (confirmPasswordInput.value) {
        confirmPasswordInput.classList.remove('success');
    }
});

console.log('Form validation script loaded successfully!');