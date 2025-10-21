class USER{
 constructor(name, roll){
this.name=name;
this.roll=roll;

  }
 view(){
  console.log("gooed");
 }
}
class admin extends USER{
constructor(name,gg)
{
  super(name,gg);
}
  EDITDATA(){
    console.log("hii");
  }
}
let v=new USER("sujit",47);
v.view();
let g=new admin("NN",12);
