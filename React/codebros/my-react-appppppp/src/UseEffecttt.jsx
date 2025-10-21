import { useEffect, useState } from "react";

function Jau(){
     const [aa,setaa]=useState(0)
  useEffect(()=>{document.title=aa},[aa])
 
  return<>
  <p>{aa}</p><button onClick={()=>{setaa(e=>e+1)}}>click</button></>

}
export default  Jau

// import { useEffect, useState } from "react";

// function Jau() {
//   const [aa, setAa] = useState(0);

//   // Correct useEffect syntax
//   useEffect(() => {
//     document.title = aa; // assign value directly, not as an object
//   }, [aa]); // include 'aa' so title updates when 'aa' changes

//   return (
//     <>
//       <p>{aa}</p> {/* display the value of aa, not the string "aa" */}
//       <button onClick={() => setAa(e => e + 1)}>click</button>
//     </>
//   );
// }

// export default Jau;
