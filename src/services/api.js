async function getDBUsers() {
    const response = await fetch('http://localhost:3000/users')
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function getDBUser(id) {
    const response = await fetch(`http://localhost:3000/users/${id}`)
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function addDBUser(user) {
    const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' }
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function removeDBUser(id) {
    const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: 'DELETE'
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function changeDBUser(user) {
    const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        method: 'PUT',
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' }
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function changeDBUserPassword(id, newPassword) {
    const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ password: newPassword }),
        headers: { 'Content-Type': 'application/json' }
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

// ------------------ MÓDULOS ------------------
async function getDBModules() {
    const response = await fetch('http://localhost:3000/modules')
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

// ------------------ LIBROS ------------------
async function getDBBooks() {
    const response = await fetch('http://localhost:3000/books')
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function getDBBook(id) {
    const response = await fetch(`http://localhost:3000/books/${id}`)
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function addDBBook(book) {
    const response = await fetch('http://localhost:3000/books', {
        method: 'POST',
        body: JSON.stringify(book),
        headers: { 'Content-Type': 'application/json' }
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function removeDBBook(id) {
    const response = await fetch(`http://localhost:3000/books/${id}`, { method: 'DELETE' })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}

async function changeDBBook(book) {
    const response = await fetch(`http://localhost:3000/books/${book.id}`, {
        method: 'PUT',
        body: JSON.stringify(book),
        headers: { 'Content-Type': 'application/json' }
    })
    if (!response.ok) throw `Error ${response.status} de la BBDD: ${response.statusText}`
    return await response.json()
}


export {
    getDBUsers,
    getDBUser,
    addDBUser,
    removeDBUser,
    changeDBUser,
    changeDBUserPassword,
    getDBModules,
    getDBBooks,
    getDBBook,
    addDBBook,
    removeDBBook,
    changeDBBook
}