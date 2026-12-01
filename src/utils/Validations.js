
export function validateEmail(email) {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
        return "Email is required.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
        return "Please enter a valid email address.";
    }

    return null;
}


export function validatePassword(password) {
    if (!password) {
        return "Password is required.";
    }

    if (password.length < 6) {
        return "Password must contain at least 6 characters.";
    }

    if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one uppercase letter.";
    }

    if (!/[a-z]/.test(password)) {
        return "Password must contain at least one lowercase letter.";
    }

    if (!/[0-9]/.test(password)) {
        return "Password must contain at least one number.";
    }

    return null;
}

export function validateLoginPassword(password) {
    if (!password) {
        return "Password is required.";
    }

    return null;
}