function List(props){
    const fru=props.item;
    const caragory =props.category;
    const listitm=fru.map(frut=><li key={frut.id}>{frut.name +" this is "+frut.sec}</li>)
    
    return <>
           <h1>{caragory}</h1>
           <ol>{listitm}</ol>
    </>

}
export default List