import "./ProductView.css";

// Components

import Main from "./Main.js";

// Data

import { MAIN_DATA } from "./data.js";

function ProductView() {
  const data = MAIN_DATA[1];

  return (
    <>
      <Main
        content={
          <>
            <p>{data.content}</p>
            <div className="productGrid">
              {data.products.map((product) => (
                <div className="productCard" key={product.name}>
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                  <a className="credit" href={product.link}>
                    {product.credit}
                  </a>
                </div>
              ))}
            </div>
          </>
        }
      />
    </>
  );
}

export default ProductView;
