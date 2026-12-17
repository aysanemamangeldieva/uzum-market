function Card({name, price, pricetag,img,origin, star}){
    return(<>
    <div className="card">
        <img src={img} alt="" />
        <h1>{price}</h1>
        <h3>{origin}</h3>
        <h2> <mark> {pricetag}</mark></h2>
        <p>{name}</p>
        <h5>⭐{star}</h5>
        <button>Savatga</button>
    </div>
    </>)
}
export default Card