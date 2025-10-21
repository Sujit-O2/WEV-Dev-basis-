let ff= new Promise((resolve,reject)=>{
    console.log("good morning");
    resolve("sucess") 
});
function sujit(a){
    let pp=new Promise((resolve,reject)=>{setTimeout(()=>{
        console.log("good morning ",a);
        resolve("the end");
        //reject("error");
    },4000);
})
return pp;}; 
let bc=sujit(1);
  const ffg= ()=>{
    return new Promise((resolve,reject)=>{
        console.log("good morning");
        resolve("sucess") 
    });

  }
  fffg=ffg();
  fffg.then(()=>{console.log("good night")});
  fffg.catch(()=>{
 console.log("ERROR")
  });
     sujit("sujit").then((res)=>{
        return sujit("jagan");
     }).then((res)=>{return sujit("rudra")}).then((res)=>{
                  console.log(res);
     })