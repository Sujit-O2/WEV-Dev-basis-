const s="sujitswain"
const a=[];
for (i=0;i<s.length;i++){
    flag=0;
    for(j=0;j<a.length;j++){
        if(s[i]==a[j]){
         flag++;
         break;
        }
    }
    if(flag==0){
        a.push(s[i])
    }
}
console.log(a.join(""))