const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

export function signup(username, email, password) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const userExists = users.find(user => user.email === email);

    if (userExists) {
        return { success: false, message: 'Email has already been registered' };
    }

    const newUser = {
        username: username,
        email: email,
        password: password
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'Signup successful!' };
}

export function login(email, password) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const validUser = users.find(user => user.email === email && user.password === password);

    if (validUser) {
        const sessionUser = {
            username: validUser.username,
            email: validUser.email
        };

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
        return { success: true };
    } else {
        return { success: false, message: 'Invalid email or password' };
    }

}
export function getCurrentUser() {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    if (userStr) {
        return JSON.parse(userStr);
    }
    return null;
}

export function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
}