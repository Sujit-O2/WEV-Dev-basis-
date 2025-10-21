let c=document.querySelectorAll(".box");
console.log(c);
c[0].innerText="good morning";
c[1].innerText="good night";
c[2].innerText="good evening";
let a=1;
for(div of c){
    div.innerText=`good moorning ${a}`;
    a++;
}