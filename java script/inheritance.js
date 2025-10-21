class sujit{
       constructor(){
       this.ceo_name="sujit swain";
       }
       salary(max){
        console.log(max);
       }
}
class jagan extends sujit{
    constructor(hii){
        console.log("goof");
        super();
    }
    
    work(){
        console.log("work ghard");
    }
}
let ss=new sujit();
let v=new jagan("good");
