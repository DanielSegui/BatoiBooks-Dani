export default class View {
  constructor() {
    this.messages = document.getElementById("messages");
    this.bookList = document.getElementById("bookList");
    this.form = document.getElementById("form");
    this.bookForm = document.getElementById("bookForm");
    this.remove = document.getElementById("remove");
    this.about = document.getElementById("about");
  }

  setBookSubmitHandler(callback) {
    if (!this.bookForm) return;
    this.bookForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = Object.fromEntries(new FormData(this.bookForm));
      callback({
        moduleCode: formData.moduleCode || "MOCK",
        publisher: formData.publisher || "Apunts",
        pages: formData.pages || "76",
        price: formData.price || "34",
        comments: formData.comments || "Muy buen estado",
        status: formData.status || "bad",
      });
    });
  }

  setBookRemoveHandler(callback) {
    if (!this.remove) return;
    this.remove.addEventListener("click", () => {
      callback("1");
    });
  }
}

