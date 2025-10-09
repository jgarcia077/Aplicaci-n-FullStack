import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getproducts();
  }, []);

  const getproducts = async () => {
    const response = await fetch('http://localhost:3000/products');
    const data = await response.json();
    setProducts(data.products);
  };

  return (
    <>
      <h1 className="productos-titulo">Productos</h1>
      <div className="productos-grid">
        {products.map((product) => (
          <div key={product.id} className="producto-card">
            <img
              src={product.image}
              alt={product.name}
              className="producto-imagen"
            />
            <h2 className="producto-nombre">{product.name}</h2>
            <p className="producto-precio">${product.price}</p>
            <button className="producto-boton">Agregar al carrito</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App