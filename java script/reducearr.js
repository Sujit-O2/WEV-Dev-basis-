let a=prompt("enter the number:");
let b=[];
for(let i=1;i<=a;i++){
   b.push(i)
}
let sum= b.reduce((cur,val)=>{
 return cur+val;
});
let product=b.reduce((cur,val)=>{
 return cur*val;
});
 