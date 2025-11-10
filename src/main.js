import './style.css'
import batoiLogo from '/logoBatoi.png'
import Controller from './controller/controller.class'

document.querySelector('#app').innerHTML = `
  <header>
    <img src="${batoiLogo}" alt="Batoi Logo">
    <h1>Biblioteca Batoi</h1>
  </header>
  <nav>
    <ul>
      <li><a href="#list">Ver Libros</a></li>
      <li><a href="#form">Añadir Libro</a></li>
      <li><a href="#about">Acerca de...</a></li>
    </ul>
  </nav>
  <div id="messages"></div>
  <main>
    <div id="list"></div>
    <div id="remove">
      <label>Indica la id del libro a eliminar:</label>
      <input type="number" id="id-remove" min="1">
      <button id="removeBookButton">Borrar Libro</button>
    </div>
    <div id="form">
      <form>
        <legend>Añadir un nuevo libro:</legend>
        <div>
          <label>Módulo:</label>
          <select id="module-code">
            <option>--- Selecciona un módulo ---</option>
          </select>
        </div>
        <div>
          <label>Editorial:</label>
          <input type="text" id="publisher" required>
        </div>
        <div>
          <label>Precio:</label>
          <input type="number" id="price" required min="0" step="0.01">
        </div>
        <div>
          <label>Páginas:</label>
          <input type="number" id="pages" required min="1">
        </div>
        <div>
          <label>Estado:</label><br>
            <input type="radio" name="status" value="new" required>Nuevo<br>
            <input type="radio" name="status" value="good" required>Bueno<br>
            <input type="radio" name="status" value="bad" required>Malo<br>
            <input type="radio" name="status" value="digital" required>Digital<br>
        </div>
        <div>
          <label>Comentarios:</label>
          <textarea id="comments"></textarea>
        </div>
        <button type="submit">Guardar</button>
        <button type="reset">Reset</button>
      </form>
    </div>
    <div id="about"><p>Nam venenatis est non ullamcorper pretium. Donec volutpat urna in odio euismod. Nam venenatis est non ullamcorper pretium.</p></div>
  </main>
  <footer>
    <p>Daniel Seguí</p>
  </footer>
`

document.addEventListener('DOMContentLoaded', () => {
  const myController = new Controller()
  myController.init()
})