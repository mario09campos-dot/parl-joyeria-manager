import React, { useEffect, useMemo, useState } from "react";
import "./index.css";

export default function ParlJoyeriaBusinessManager() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [search, setSearch] = useState("");

  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    gold: "10K",
    cost: "",
    price: "",
    stock: "",
  });

  const [saleForm, setSaleForm] = useState({
    product: "",
    quantity: 1,
    customer: "",
    payment: "Cash",
  });

  const [expenseForm, setExpenseForm] = useState({
    description: "",
    amount: "",
  });

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem("parl_products");
      const savedSales = localStorage.getItem("parl_sales");
      const savedExpenses = localStorage.getItem("parl_expenses");

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedSales) setSales(JSON.parse(savedSales));
      if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("parl_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("parl_sales", JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem("parl_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addProduct = () => {
    if (!productForm.name || !productForm.price || !productForm.stock) {
      alert("Please complete required product fields.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: productForm.name,
      category: productForm.category,
      gold: productForm.gold,
      cost: Number(productForm.cost || 0),
      price: Number(productForm.price || 0),
      stock: Number(productForm.stock || 0),
    };

    setProducts((prev) => [...prev, newProduct]);

    setProductForm({
      name: "",
      category: "",
      gold: "10K",
      cost: "",
      price: "",
      stock: "",
    });
  };

  const addSale = () => {
    const selectedProduct = products.find(
      (p) => p.id === Number(saleForm.product)
    );

    if (!selectedProduct) {
      alert("Please select a product.");
      return;
    }

    const quantity = Number(saleForm.quantity);

    if (quantity <= 0 || selectedProduct.stock < quantity) {
      alert("Invalid quantity.");
      return;
    }

    const newSale = {
      id: Date.now(),
      product: selectedProduct.name,
      customer: saleForm.customer,
      payment: saleForm.payment,
      quantity,
      total: selectedProduct.price * quantity,
      date: new Date().toLocaleDateString(),
    };

    setSales((prev) => [newSale, ...prev]);

    setProducts((prev) =>
      prev.map((product) =>
        product.id === selectedProduct.id
          ? {
              ...product,
              stock: product.stock - quantity,
            }
          : product
      )
    );

    setSaleForm({
      product: "",
      quantity: 1,
      customer: "",
      payment: "Cash",
    });
  };

  const addExpense = () => {
    if (!expenseForm.description || !expenseForm.amount) {
      alert("Please complete expense fields.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      description: expenseForm.description,
      amount: Number(expenseForm.amount),
      date: new Date().toLocaleDateString(),
    };

    setExpenses((prev) => [newExpense, ...prev]);

    setExpenseForm({
      description: "",
      amount: "",
    });
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const term = search.toLowerCase();

      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.gold.toLowerCase().includes(term)
      );
    });
  }, [products, search]);

  const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
  const totalExpenses = expenses.reduce(
    (acc, expense) => acc + expense.amount,
    0
  );

  const totalInvestment = Number(investmentAmount || 0);
  const remainingInvestment = totalInvestment - totalExpenses;
  const estimatedProfit = totalRevenue - totalExpenses;

  return (
    <div className="container">
      <div style={{ marginBottom: 30 }}>
        <h1 style={{ fontSize: 52, marginBottom: 10 }}>
          Parl Joyería Manager
        </h1>

        <p style={{ color: "#666" }}>
          Inventory, sales and expense control for your jewelry business.
        </p>
      </div>

      <div className="grid grid-4">
        <div className="card">
          <p>Investment Available</p>

<input
  type="number"
  placeholder="Enter available investment"
  value={investmentAmount}
  onChange={(e) => setInvestmentAmount(e.target.value)}
  className="summary-input"
  style={{ marginTop: 12 }}
/>

          <h2>${totalInvestment.toFixed(2)}</h2>
        </div>

        <div className="card">
          <p>Revenue</p>
          <h2>${totalRevenue.toFixed(2)}</h2>
        </div>

        <div className="card">
          <p>Expenses</p>
          <h2>${totalExpenses.toFixed(2)}</h2>
        </div>

        <div className="card">
          <p>Remaining Investment</p>
          <h2>${remainingInvestment.toFixed(2)}</h2>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <p>Estimated Profit</p>
        <h2>${estimatedProfit.toFixed(2)}</h2>
      </div>

      <div className="grid grid-3" style={{ marginTop: 24 }}>
        <div className="card">
          <div className="section-title">Add Product</div>

          <div style={{ display: "grid", gap: 12 }}>
            <input
              placeholder="Product name"
              value={productForm.name}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="Category"
              value={productForm.category}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  category: e.target.value,
                })
              }
            />

            <select
              value={productForm.gold}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  gold: e.target.value,
                })
              }
            >
              <option>10K</option>
              <option>14K</option>
              <option>18K</option>
            </select>

            <input
              type="number"
              placeholder="Cost"
              value={productForm.cost}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  cost: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Selling price"
              value={productForm.price}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  price: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Stock quantity"
              value={productForm.stock}
              onChange={(e) =>
                setProductForm({
                  ...productForm,
                  stock: e.target.value,
                })
              }
            />

            <button onClick={addProduct}>Save Product</button>
          </div>
        </div>

        <div className="card">
          <div className="section-title">Register Sale</div>

          <div style={{ display: "grid", gap: 12 }}>
            <select
              value={saleForm.product}
              onChange={(e) =>
                setSaleForm({
                  ...saleForm,
                  product: e.target.value,
                })
              }
            >
              <option value="">Select product</option>

              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} ({product.stock} left)
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Quantity"
              value={saleForm.quantity}
              onChange={(e) =>
                setSaleForm({
                  ...saleForm,
                  quantity: e.target.value,
                })
              }
            />

            <input
              placeholder="Customer name"
              value={saleForm.customer}
              onChange={(e) =>
                setSaleForm({
                  ...saleForm,
                  customer: e.target.value,
                })
              }
            />

            <select
              value={saleForm.payment}
              onChange={(e) =>
                setSaleForm({
                  ...saleForm,
                  payment: e.target.value,
                })
              }
            >
              <option>Cash</option>
              <option>Card</option>
              <option>Transfer</option>
              <option>Tigo Money</option>
            </select>

            <button onClick={addSale}>Register Sale</button>
          </div>
        </div>

        <div className="card">
          <div className="section-title">Add Expense / Investment</div>

          <div style={{ display: "grid", gap: 12 }}>
            <input
              placeholder="Expense or investment description"
              value={expenseForm.description}
              onChange={(e) =>
                setExpenseForm({
                  ...expenseForm,
                  description: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Amount"
              value={expenseForm.amount}
              onChange={(e) =>
                setExpenseForm({
                  ...expenseForm,
                  amount: e.target.value,
                })
              }
            />

            <button onClick={addExpense}>
              Save Expense / Investment
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div className="section-title">Inventory</div>

          <input
            placeholder="Search inventory"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 260 }}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Gold</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category || "—"}</td>
                  <td>{product.gold}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      style={{ background: "#991B1B" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 24, marginBottom: 40 }}>
        <div className="section-title">Recent Sales</div>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Customer</th>
              <th>Payment</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {sales.length > 0 ? (
              sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.product}</td>
                  <td>{sale.customer || "Walk-in"}</td>
                  <td>{sale.payment}</td>
                  <td>${sale.total.toFixed(2)}</td>
                  <td>{sale.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No sales registered yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
