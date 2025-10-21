const arr=[1,2,3,2,1,3,1,2]
const a= new Set()
for(let i=0;i<arr.length-1;i++){
   for(let j=i+1;j<arr.length;j++){
    if(arr[i]==arr[j]){
        a.add(arr[i])
    }
   }
}
s="sujit";
let newarr=Array.from(a)
console.log(newarr.join(","))
console.log(newarr.length)
