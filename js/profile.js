const profileUser = document.getElementById('profileUser')
const localUser = JSON.parse(localStorage.getItem('currentUser'))

profileUser.innerHTML = `
    <p>${localUser.firstName}</p>
    <p>${localUser.email}</p>
`