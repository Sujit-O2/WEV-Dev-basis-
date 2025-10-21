const Card=({phone})=>{
console.log(phone)
 return <>
     <div className="col-md-4">
     {
                phone.map((phon,index)=>(
                    

        <div className="card" key={index}>
            <div className="card-header">
                <h2>{phon.name}</h2>
            </div>
            <div className="card-body">
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing esoluta reiciendis illum magni officiis mollitia praesentium eius sequi, at libero et omnis ab dolores distinctio dolore debitis inventore consequatur quo a vero ducimus est! Hic error, tenetur vel cum officia assumenda maiores molestiae? Similique tenetur numquam in commodi harum aut reprehenderit, inventore at, nostrum non sapiente dicta adipisci enim distinctio incidunt! Officia, quibusdam quo iste molestiae temporibus id illo excepturi repudiandae praesentium consectetur amet nesciunt quia beatae recusandae. Nostrum sequi aliquid asperiores nulla error. Officiis consectetur et amet atque?</p>
            </div>
            <div className="card-footer">
             
                <h1>{"$"+phon.rp}</h1>&nbsp;<h2><del>{"$"+phon.price}</del></h2>
                <a href="" className="btn btn-info">Add</a>
            </div>
        </div>
     
     
    ))
}
</div>
 </>
}
export default Card