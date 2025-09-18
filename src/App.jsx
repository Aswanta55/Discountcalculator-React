import { useState } from "react";
import "./App.css";



function DiscountCalculator(){
  const [price,setPrice]=useState("");
  const [discount,setDiscount] =useState(null);
  const [finalPrice,setFinalPrice]=useState(null);
  const [saved,setSaved]=useState(null);

const calculateDiscount=()=>{
  if(price===""||discount ===""){
    alert("Please enter both value!")
    return;
  }
  const p =parseFloat(price);
  const d= parseFloat(discount);

  if(isNaN(p)||isNaN(d)){
    alert("Please enter valid number!")
    return;
  }
  const discountAmount =(p*d)/100
  const result =p-discountAmount;
  
  setFinalPrice(result.toFixed(2));
  setSaved(discountAmount.toFixed(2))
};
return(
  <div className="container">
    <h2>Discount Calculator</h2>
    <input type="number" placeholder="Enter OriginalPrice" value={price} onChange={(e)=> setPrice(e.target.value)}
    className="input" />
    <input type="number" placeholder="Enter Discount %" value={discount} onChange={(e)=>setDiscount(e.target.value)}
    className="input" />

    <button onClick={calculateDiscount} className="button">Calculate</button>

    {finalPrice !==null &&(
      <div className="result">
        <h3>Final Price :₹{finalPrice}</h3>
        <p>You saved:₹{saved}</p>
      </div>
    )}
  </div>
);
}
export default DiscountCalculator;