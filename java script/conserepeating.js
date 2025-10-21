const s="suuuuujjjjjiiiiiitttt"
var a='a';
 var MaxSize=0;
for(let i=0;i<s.length;i++){
    let count=1;
    for(let j=i+1;j<s.length;j++){
        if(s[i]!=s[j]){
            break
        }
        count++
    }
    if(count>MaxSize){
        MaxSize=count;
        a=s[i];
    }
}
