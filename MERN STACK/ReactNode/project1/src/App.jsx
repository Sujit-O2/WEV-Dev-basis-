import Card from "./Card";
function App(){
  const phone=[
    {name:"vivo200",price:"10000",rp:"1000"},
    {name:"pixel",price:"100120",rp:"1000"},  
    {name:"vivo t2x",price:"10223000",rp:"100320"}
  ]
  let name='sujit';
  let arr=['sujit','jagan', 'rudra'];
  return <><h1>hellow swain sujit</h1>
          <h2>sujit swain</h2>
          <h3>jagan</h3>
          <button className="btn btn-success">hellow</button>
          <h1>{name}</h1>
          <div className="row">
            <div className="col-md-3"></div>
            <div className="col-md-6">
            <ul className="list-group">
           {

           }
            {arr.map((fruit,inx)=>(
              <li key={inx} className="list-group-item">{fruit}={inx}</li>


            ))}
  
</ul>
            </div>
          </div>
          <div className="container">
            <div className="row">
             
             <Card phone={phone}/>
            </div>
          </div>
          
          </>
        
        
  // <> </> called fragments
          // in react it need to be in one tag so...r

}
// exporting App
export default App;
