import data from "./data.json"
import style from "./App.module.css"
import clsx from 'clsx';
console.log(style);

import './App.css' 
 
function App() {


  return (
    <ul className={style.product}>
    {data.map(({id,name,category,price,rating,inStock,status})=>{
      return <li key={id}
      className={clsx(style.productitem,inStock ? style.activeitem : style.notactive)}>
        <h2 className={clsx(style.producttitle,rating >= 4 ? style.less : style.more )}>{name}</h2>
        <p className={style.productcategory}>{category}</p>
        <p className={style.productprice}>{price}</p>
        <p className={style.productrating}>{rating}</p>
        <p className={style.productinstock}>{inStock ? "Active " : "NotActive"}</p>
        <p className={style.productstatus}>{status}</p>
      </li>
    })}
    </ul>
  )
}

export default App
