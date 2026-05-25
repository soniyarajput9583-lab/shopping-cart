import { useState } from "react";
import "./App.css";
export default function App(){
const products=[
    {id:1,
    name:"Shoes",
    price:1200,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"




},
{
    id:2,
    name:"Watch",
    price:2000,

    image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49"


},
{
    id:3,
    name:"Bag",
    price:1500,
    image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa"


}
];
const [cart,setCart]=useState([]);
const addToCart =(product)=>{
const existingItem =cart.find(
    (item)=>item.id===product.id
);
if(existingItem){
    const updatedCart =cart.map((item)=>
    item.id===product.id?{...item,quantity:item.quantity+1}:item);
    setCart(updatedCart);
}else{
    setCart([
        ...cart,
        {...product,quantity:1}
    ]);
}   


};
const removeItem =(index)=>{
    const updatedCart = cart.filter((_,i)=>i !==index);
    setCart(updatedCart);

};
const totalPrice= cart.reduce((total,item)=>{
    return total+item.price *item.quantity;
},0);
return(
    <div className="container">
        <h1>Shopping Cart</h1>
        <h2>Total items:{cart.length}</h2>
        <h2>Total price:{totalPrice}</h2>
        <div className="products">
            {
                products.map((item)=>(
                    <div className="card"key={item.id}>
                        <img src={item.image}alt="" />
                        <h2>{item.name}</h2>
                        <p>{item.price}</p>
                        <button onClick={()=>addToCart(item)}>Add To Cart</button>
                    </div>

                ))
            }
        </div>
        <div className="cart-section">
<h1>Cart items</h1>   
{
    cart.length ===0?(
        <p>Cart is Empty</p>
    ):(
        cart.map((item,index)=>(
            <div className="cart-item"key={index}>
                <h3>{item.name}</h3>
                <p>{item.price}</p>
<p>Quantity:{item.quantity}</p>         

                <button onClick={()=>removeItem(index)}>Remove</button>
            </div>
        ))
    )
}

        </div>
    </div>
)

}