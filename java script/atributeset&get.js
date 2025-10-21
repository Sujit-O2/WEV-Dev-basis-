let aa= document.querySelector("p");
console.log(aa.getAttribute("id"));
aa.setAttribute("id","jagan");
aa.style.backgroundColor="pink";
aa.style.color="green";
aa.style.textAlign="center";
aa.style.borderRadius="70%";
let newa=document.createElement("button");
newa.innerHTML="<I>die</I>";

let bb=document.querySelector("div");
bb.append(newa);
// bb.prepend(newa);
// bb.after(newa);
// bb.before(newa);
bb.remove();