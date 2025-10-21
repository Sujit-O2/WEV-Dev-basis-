let a=prompt("enter your name");
let ss={
    name: "sujit",
    class:"B-tech 2nd year",
    rollno:22012797167
};
let output=`i am ${ss.name} student of your college class ${ss.class} regestratoin no is=${ss.rollno}`;
console.log(output);
console.log(output.slice(2,6));
console.log(output.concat(a));