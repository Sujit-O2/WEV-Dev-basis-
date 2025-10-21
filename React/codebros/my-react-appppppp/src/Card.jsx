import pro from './assets/su.jpg'
function Card(){
    return(

        <div className="card">
            <img className='imgc' src={pro} alt="sujit" />
            <h2 className='card_tit'>Sujit swain</h2>
            <p>i like to code java</p>
        </div>
    );
}
export default Card