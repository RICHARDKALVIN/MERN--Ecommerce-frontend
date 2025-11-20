import {HeaderComponent} from '../../components/HeaderComponent'
import {useEffect ,useState} from 'react';
import { ProductsGrid } from './ProductsGrid';
import axios from 'axios';
import './HomePage.css';

export function HomePage({cart,loadCart}){
  
  const [products ,setProducts] =useState([]);
  

  useEffect(()=>{
    async function getP() {
      const response = await axios.get('/api/products');
      setProducts(response.data);
      
    }
    getP();
    
    
   
    
  } ,[] );

    return (
     <>
        <title>Ecommerce Project</title>
        
        <HeaderComponent cart={cart}/>
        <div className="home-page">
         <ProductsGrid  products={products} loadCart={loadCart}/>
        </div>
    </>
    );
}