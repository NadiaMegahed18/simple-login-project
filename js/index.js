// =================Function to retrieve user data from Local Storage=========================
let users = [];
function getUsers() {
    const storedUsersString = localStorage.getItem('users');
    if (storedUsersString) {
        return JSON.parse(storedUsersString);
    }
    return [];
}
users = getUsers();

//========================= Function to save user data to Local Storage==============================
function saveUsers(usersArray) {
    localStorage.setItem('users', JSON.stringify(usersArray));
    users = usersArray;
}

// DOM elements (getting elements from HTML)=================================
const mainContainer = document.getElementById('mainContainer');
const systemTitle = document.getElementById('systemTitle');
const loginbox = document.getElementById('loginbox');
const signupbox = document.getElementById('signupbox');
const homePage = document.getElementById('homePage');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginAlert = document.getElementById('loginAlert');
const signupAlert = document.getElementById('signupAlert');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const switchTosignup = document.getElementById('switchTosignup');
const switchTologin = document.getElementById('switchTologin');
const logoutBtn = document.getElementById('logoutBtn');
const welcomeMessage = document.getElementById('welcomeMessage');




function isInputEmpty(input1, input2, input3 = null) {
    if (input1.value.trim() === '' || input2.value.trim() === '') {
        return true;
    }
    if (input3 !== null && input3.value.trim() === '') {
        return true;
    }
    return false;
}

function displayFormToShow(formToShow, formToHide) {

    loginEmail.value = '';
    loginPassword.value = '';
    signupName.value = '';
    signupEmail.value = '';
    signupPassword.value = '';
    loginAlert.textContent = '';
    signupAlert.textContent = '';


    mainContainer.classList.remove('hidden');
    systemTitle.classList.remove('hidden');
    homePage.classList.add('hidden');


    formToShow.classList.remove('hidden');
    formToHide.classList.add('hidden');
}


switchTosignup.addEventListener('click', (e) => {
    e.preventDefault();
    displayFormToShow(signupbox, loginbox);
});

switchTologin.addEventListener('click', (e) => {
    e.preventDefault();
    displayFormToShow(loginbox, signupbox);
});


signupBtn.addEventListener('click', () => {
    signupAlert.textContent = '';

    if (isInputEmpty(signupName, signupEmail, signupPassword)) {
        signupAlert.textContent = 'All inputs are required';
        return;
    }

    const isEmailAlreadyRegistered = users.find(user =>
        user.email.toLowerCase() === signupEmail.value.toLowerCase()
    );

    if (isEmailAlreadyRegistered) {
        signupAlert.textContent = 'Email already registered';
        return;
    }

    const newUser = {
        name: signupName.value,
        email: signupEmail.value.toLowerCase(),
        password: signupPassword.value
    };

    users.push(newUser);
    saveUsers(users);

    signupAlert.textContent = 'Success! You can now Sign In.';
    signupAlert.style.color = '#7CFC00';
});


loginBtn.addEventListener('click', () => {
    loginAlert.textContent = '';

    if (isInputEmpty(loginEmail, loginPassword)) {
        loginAlert.textContent = 'All inputs are required';
        return;
    }

    const user = users.find(u =>
        u.email.toLowerCase() === loginEmail.value.toLowerCase() &&
        u.password === loginPassword.value
    );

    if (user) {
        localStorage.setItem('currentUser', user.name);
        showHomePage(user.name);
    } else {
        loginAlert.textContent = 'Invalid email or password';
    }
});


function showHomePage(userName) {

    mainContainer.classList.add('hidden');
    systemTitle.classList.add('hidden');
    loginbox.classList.add('hidden');
    signupbox.classList.add('hidden');


    homePage.classList.remove('hidden');
    welcomeMessage.textContent = `Welcome, ${userName}!`;
}


logoutBtn.addEventListener('click', () => {

    localStorage.removeItem('currentUser');


    displayFormToShow(loginbox, signupbox);
});


window.addEventListener('load', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showHomePage(currentUser);
    } else {
        displayFormToShow(loginbox, signupbox);

        homePage.classList.add('hidden');
    }
});