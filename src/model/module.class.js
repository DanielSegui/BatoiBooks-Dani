export default class module {
    constructor(code, cliteral, vliteral, courseId){
        this.code = code;
        this.cliteral = cliteral;
        this.vliteral = vliteral;
        this.courseId = courseId;
    }

    toString(){
        return 'code: ' + this.code + ', cliteral: ' + this.cliteral
    }
}