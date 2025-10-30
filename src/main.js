import './style.css'
import Modules from './model/modules.class'
import Users from './model/users.class'
import Books from './model/books.class'
import { getDBUsers } from './services/api'

document.querySelector('#app').innerHTML = `
  <header>
   <img src="public/logoBatoi.png" alt="logo">
   <p>Abre la consola<p>
  </header>
  <nav>
    <ul>
      <li><a href="#list">Ver libros</a></li>
      <li><a href="#form">Añadir Libro</a></li>
    <li><a href="#about">Acerca de...</a></li>
  </ul>
</nav>
<div id="messages">Aquí aparecerán los mensajes al usuario</div>
<div id="remove">
  <h2>Eliminar Libro</h2>
  <label for="bookId">ID del libro:</label>
  <input type="text" id="bookId" placeholder="Introduce la ID del libro">
  <button>Eliminar</button>
</div> 

<label for="module">Módulo:</label>
<select id="module">
  <option value="">Selecciona un módulo</option>
</select><br>

<label for="editorial">Editorial:</label>
<input type="text" id="editorial"><br>

<label for="precio">Precio:</label>
<input type="number" id="precio"><br>

<label for="paginas">Páginas:</label>
<input type="number" id="páginas"><br>

<label for="estado">Estado:</label><br>

<label for"comentarios">Comentarios:</label>
<textarea id="comentarios" rows="3" cols="30"></textarea><br>

<button type="button">Añadir</button>
<button type"reset">Reset</button>
`

const modules = new Modules();
const users = new Users();
const books = new Books();

(async () => {
  modules.populate();
  users.populate();
  books.populate();

  console.group('Libros del módulo 5021');
  console.log(books.booksFromModule('5021'));
  console.groupEnd();

  console.group('Libros nuevos (status "new")');
  console.log(books.booksWithStatus('new'));
  console.groupEnd();
})();