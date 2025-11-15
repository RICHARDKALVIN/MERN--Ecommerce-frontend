import {HeaderComponent} from '../../components/HeaderComponent'
import {useEffect ,useState} from 'react';
import { ProductsGrid } from './productsGrid';
import axios from 'axios';
import './HomePage.css';

export function HomePage({cart}){
  
  const [products ,setProducts] =useState([]);
  

  useEffect(()=>{
   axios.get('/api/products')
    .then((response)=>{
       setProducts(response.data);
    });
    
  } ,[] );

    return (
     <>
        <title>Ecommerce Project</title>
        
        <HeaderComponent cart={cart}/>
        <div className="home-page">
         <ProductsGrid  products={products}/>
        </div>
    </>
    );
}