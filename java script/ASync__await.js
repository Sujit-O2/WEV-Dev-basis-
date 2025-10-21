function sujit(data){
    return new Promise((reslove,reject)=>{
   setTimeout(() => {
   console.log("downlord :",data);
   reslove(200);
    }, 2000)});
}
async function ff(){
    await sujit(200);
    await sujit(400);
}
//IIFI : IMMIDENTELY INVOKED FUNCTION EXPRESSION 
(async()=>{
    await sujit(200);
    await sujit(400);
})();