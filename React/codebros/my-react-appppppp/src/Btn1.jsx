function Btn(){
    const hendelClick=()=>{console.log("fuck you")}
    const hdl2=(name)=>{console.log(`${name} stop Clicking me`)}
const hend=(e)=>{e.target.textContent="Fuck"}


    return<><button onDoubleClick={(e)=>hend(e)}>Click me😘</button></>

}
export default Btn