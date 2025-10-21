const url="https://cat-fact.herokuapp.com/facts";
// let aa=fetch(url);
// console.log(aa);





// async function gg(){
//     console.log("good");
//     let aa=await fetch(url);
// let bb= await aa.json();
//  console.log(bb[2].text);
// }
function aaa(){
    fetch(url).then((res)=>{
        return res.json();
    }).then((tt)=>{
        console.log(tt[2].text);
    })
}