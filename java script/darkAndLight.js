let a=document.querySelector("button");
let aa="day";
a.addEventListener("click",()=>{
 if(aa=="day"){
    document.body.setAttribute("id","dark");
    aa="night";
    console.log("good");
 }
 else{
    document.body.setAttribute("id","light");
  aa="day";
 }
})