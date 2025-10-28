import React, {useEffect, useState} from 'react';

export default function Catalog(){
  const [products, setProducts] = useState([]);
  useEffect(()=> {
    fetch('http://127.0.0.1:8000/api/products/')
      .then(r => r.json())
      .then(data => setProducts(data));
  }, []);
  return (
    <div>
      <h1>Catalogue</h1>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image ? `http://127.0.0.1:8000${p.image}` : ''} alt={p.name}/>
            <h3>{p.name}</h3>
            <p>{p.price} €</p>
          </div>
        ))}
      </div>
    </div>
  );
}
