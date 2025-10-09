export default class Book {
    constructor(book){
        this.id = book.id;
        this.userId = book.userId;
        this.moduleCode = book.moduleCode;
        this.publisher = book.publisher;
        this.price = book.price;
        this.pages = book.pages;
        this.status = book.status;

        //Manera 1 Juan
        this.photo = book.photo || '';
        this.comments = book.comments || '';
        
        //Manera 2 Juan
        if(book.soldDate){
            this.soldDate = book.soldDate
        }else{
            this.soldDate = '';
        }
    }

    toString(){
        return 'id: ' + this.id + ', userId: ' + this.userId + ', moduleCode: ' + this.moduleCode + ', price: ' + this.price + ', status: ' + this.status
    }
}