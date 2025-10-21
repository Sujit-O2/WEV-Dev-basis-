const jaa={
    name:"sujitswain",
    class:"btech",
   suu(){
       console.log("good morning" +this.class);
    }
};
//in any object there is a default object that is prototype that stores many function
// for ex in array push and pop function
//  array is also a object
//  we can  creat an pritotypeobject by using objname.__proto__=fun name or vat name;
jaa.__proto__=jaa.suu;
class jagan{
    constructor(brand){
        this.brand=brand;
        name=jagan;
    }
    suju(){
         console.log("good afternoon everyone");
    };
    aaaaa(){
        alert("good");
    }}   
let su=new jagan("hello");
let jagu=new jagan();
let a=su.suju;
su.aaaaa;