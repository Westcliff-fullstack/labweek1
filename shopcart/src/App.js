import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: "Unisex Cologne", image: "/images/cologne.jpg", quantity: 0 },
        { id: 2, name: "Apple Watch", image: "/images/applewatch.jpg", quantity: 0 },
        { id: 3, name: "Unique Mug", image: "/images/mug.jpg", quantity: 0 },
        { id: 4, name: "Mens Wallet", image: "/images/wallet.jpg", quantity: 0 }
      ],
      siteName: "Shop to React"
    };
  }

  handleQuantityChange = (id, delta) => {
    this.setState((prevState) => ({
      products: prevState.products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p
      )
    }));
  };

  getTotalQuantity = () => {
    return this.state.products
      .map((p) => p.quantity)
      .reduce((sum, qty) => sum + qty, 0);
  };

  render() {
    return (
      <div className="container-fluid py-3">
        <Header
          siteName={this.state.siteName}
          totalItems={this.getTotalQuantity()}
        />
        <ProductList
          products={this.state.products}
          onQuantityChange={this.handleQuantityChange}
        />
      </div>
    );
  }
}

function Header(props) {
  return (
    <header className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
      <h1 className="h3 mb-0 font-weight-bold">{props.siteName}</h1>
      <div className="d-flex align-items-center">
        <FontAwesomeIcon icon={faShoppingCart} className="fa-2x mr-2" />
        <span>{props.totalItems} items</span>
      </div>
    </header>
  );
}

function ProductList(props) {
  return (
    <div className="row">
      {props.products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onQuantityChange={props.onQuantityChange}
        />
      ))}
    </div>
  );
}

function ProductItem(props) {
  const { product, onQuantityChange } = props;
  return (
    <div className="col-12 col-md-6 col-lg-3 mb-4">
      <div className="card border-0 shadow-sm h-100">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top bg-light"
          style={{ height: "180px", objectFit: "contain" }}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/180?text=" + encodeURIComponent(product.name);
          }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <div className="d-flex align-items-center mt-auto">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onQuantityChange(product.id, -1)}
              aria-label="Decrease"
            >
              −
            </button>
            <input
              type="text"
              className="form-control form-control-sm text-center mx-2"
              value={product.quantity}
              readOnly
              style={{ width: "3rem" }}
            />
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onQuantityChange(product.id, 1)}
              aria-label="Increase"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
