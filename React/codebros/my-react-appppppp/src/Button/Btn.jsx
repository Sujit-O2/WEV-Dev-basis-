import styles from './btn.module.css'
function Btn(){
    const style={
         
  backgroundColor: " rgb(133, 43, 43)",
  width: "100px",
  height: "auto",
  padding: "20px",
  cursor: "pointer",
    }
    return<>
    <button style={style}>
        click me
    </button>
    </>

}
export default Btn