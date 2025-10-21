for(let i=0;i<10;i++){
    let str="";
    for(let j=0;j<10;j++){
        str=str+j;
    }
    console.log(i,str);
}
function getData(){
    setTimeout(()=>{
    console.log("we got the the data")},4000);
} 
 function ff(getdata,cll){
    setTimeout(()=>{
        console.log("good morning");
        if(cll){
            cll();
        }
  },4000)
 }
 getData();
 ff(1,()=>{ff(2,()=>{ff(3)})});