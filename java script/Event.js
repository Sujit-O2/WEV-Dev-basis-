let aa=document.querySelector("#aa");
let i=1;
let jj= document.querySelector("#jj");
 let div=document.querySelector("div");
 let c=div.innerHTML;
  
aa.onclick=(e)=>{
    
          div.innerText="good morning"+i;
          i++;
          console.log(e);
          console.log(e.target);
          console.log(e.type);
          console.log(e.clientX);
          console.log(e.clientY);
}
jj.ondblclick=(j)=>{
    console.log("good morning");
}
div.onmouseover=()=>{
    div.style.backgroundColor="red";
}
