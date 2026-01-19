import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function App() {
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [addForm, setAddForm] = useState({
    orderId: "",
    restaurantName: "",
    itemCount: "",
    isPaid: false,
    deliveryDistance: "",
  });
  const [filters, setFilters] = useState({ status: "all", maxDistance: "" });
  const [assignDistance, setAssignDistance] = useState("");
  const [output, setOutput] = useState("");
  const [assignedOrder, setAssignedOrder] = useState(null);
  const [assigning, setAssigning] = useState(false);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.status === "paid") params.set("isPaid", "true");
    if (filters.status === "unpaid") params.set("isPaid", "false");
    if (filters.maxDistance !== "" && filters.maxDistance !== null) {
      const num = Number(filters.maxDistance);
      if (!isNaN(num) && num >= 0) {
        params.set("maxDistance", filters.maxDistance);
      }
    }
    return params.toString();
  }, [filters]);

  const fetchOrders = async (useFilters = true) => {
    setLoadingOrders(true);
    try {
      const params = useFilters ? queryParams : "";
      const response = await fetch(`${API_URL}/orders${params ? `?${params}` : ""}`);
      if (!response.ok) throw new Error("Failed to load orders");
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      setOutput(err.message || "Failed to load orders");
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchOrders(false);
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setOutput("");
    setAssignedOrder(null);
    const { orderId, restaurantName, itemCount, isPaid, deliveryDistance } = addForm;
    if (!orderId || !restaurantName || itemCount === "" || deliveryDistance === "") {
      setOutput("Fill all fields before adding an order");
      return;
    }
    const parsedItems = Number(itemCount);
    const parsedDistance = Number(deliveryDistance);
    if (!Number.isFinite(parsedItems) || parsedItems < 1) {
      setOutput("Item count must be a number ≥ 1");
      return;
    }
    if (!Number.isFinite(parsedDistance) || parsedDistance < 0) {
      setOutput("Delivery distance must be a number ≥ 0");
      return;
    }
    const body = {
      orderId,
      restaurantName,
      itemCount: parsedItems,
      isPaid: Boolean(isPaid),
      deliveryDistance: parsedDistance,
    };
    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to add order");
      setAddForm({ orderId: "", restaurantName: "", itemCount: "", isPaid: false, deliveryDistance: "" });
      setOutput("Order added");
      fetchOrders();
    } catch (err) {
      setOutput(err.message || "Failed to add order");
    }
  };

  const handleFiltersApply = (e) => {
    e.preventDefault();
    setOutput("");
    setAssignedOrder(null);
    const maxDist = filters.maxDistance.trim();
    if (maxDist !== "" && (isNaN(Number(maxDist)) || Number(maxDist) < 0)) {
      setOutput("Max distance must be a number ≥ 0");
      return;
    }
    fetchOrders(true);
  };

  const handleFilterReset = () => {
    setFilters({ status: "all", maxDistance: "" });
    setOutput("");
    setAssignedOrder(null);
    fetchOrders(false);
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    setOutput("");
    setAssignedOrder(null);
    setAssigning(true);
    const maxDist = assignDistance.trim();
    if (maxDist !== "" && (isNaN(Number(maxDist)) || Number(maxDist) < 0)) {
      setOutput("Max distance must be a number ≥ 0");
      setAssigning(false);
      return;
    }
    const body = {};
    if (maxDist !== "") {
      body.maxDistance = Number(maxDist);
    }
    try {
      const response = await fetch(`${API_URL}/orders/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 404) {
          setOutput("No order available");
        } else {
          throw new Error(data.message || "Failed to assign");
        }
        setAssigning(false);
        return;
      }
      setAssignedOrder(data);
      setOutput(`✓ Successfully assigned order ${data.orderId} (${data.restaurantName}, ${data.deliveryDistance} km)`);
      setAssignDistance("");
      fetchOrders(true);
    } catch (err) {
      setOutput(err.message || "Failed to assign");
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <p className="eyebrow">SYMB Technologies | Assignment 2</p>
          <h1>Online Food Delivery Order Manager</h1>
        </div>
        <div className="status">
          <span className="dot" />
          API: {API_URL}
        </div>
      </header>

      <div className="grid">
        <section className="panel">
          <h2>Add Order</h2>
          <form className="form" onSubmit={handleAddSubmit}>
            <label>
              Order ID
              <input
                value={addForm.orderId}
                onChange={(e) => setAddForm({ ...addForm, orderId: e.target.value })}
                placeholder="ORD-1001"
              />
            </label>
            <label>
              Restaurant
              <input
                value={addForm.restaurantName}
                onChange={(e) => setAddForm({ ...addForm, restaurantName: e.target.value })}
                placeholder="Bistro"
              />
            </label>
            <div className="row">
              <label>
                Items
                <input
                  type="number"
                  min="1"
                  value={addForm.itemCount}
                  onChange={(e) => setAddForm({ ...addForm, itemCount: e.target.value })}
                />
              </label>
              <label>
                Distance (km)
                <input
                  type="number"
                  min="0"
                  value={addForm.deliveryDistance}
                  onChange={(e) => setAddForm({ ...addForm, deliveryDistance: e.target.value })}
                />
              </label>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={addForm.isPaid}
                onChange={(e) => setAddForm({ ...addForm, isPaid: e.target.checked })}
              />
              Paid
            </label>
            <button type="submit" className="primary">
              Add Order
            </button>
          </form>
        </section>

        <section className="panel">
          <h2>Filter & Assign</h2>
          <form className="form" onSubmit={handleFiltersApply}>
            <div className="row">
              <label>
                Status
                <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                  <option value="all">All Orders</option>
                  <option value="paid">Paid Only</option>
                  <option value="unpaid">Unpaid Only</option>
                </select>
              </label>
              <label>
                Max Distance (km)
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={filters.maxDistance}
                  onChange={(e) => setFilters({ ...filters, maxDistance: e.target.value })}
                  placeholder="e.g. 5"
                />
              </label>
            </div>
            <div className="form-actions">
              <button type="submit" className="secondary">
                Apply Filters
              </button>
              {(filters.status !== "all" || filters.maxDistance !== "") && (
                <button type="button" className="ghost" onClick={handleFilterReset}>
                  Reset
                </button>
              )}
            </div>
          </form>

          <form className="form assign" onSubmit={handleAssign}>
            <label>
              AssignDelivery max distance (km)
              <input
                type="number"
                min="0"
                step="0.1"
                value={assignDistance}
                onChange={(e) => setAssignDistance(e.target.value)}
                placeholder="Leave blank for any distance"
              />
            </label>
            <button type="submit" className="primary" disabled={assigning}>
              {assigning ? "Assigning..." : "Assign Nearest Unpaid"}
            </button>
          </form>
        </section>
      </div>

      <section className="panel wide">
        <div className="panel-head">
          <h2>Orders</h2>
          <button className="ghost" onClick={fetchOrders} disabled={loadingOrders}>
            {loadingOrders ? "Refreshing..." : "Refresh"}
          </button>
        </div>
        {orders.length === 0 ? (
          <p className="muted">No orders yet</p>
        ) : (
          <div className="table">
            <div className="table-head">
              <span>ID</span>
              <span>Restaurant</span>
              <span>Items</span>
              <span>Distance</span>
              <span>Paid</span>
              <span>Assigned</span>
              <span>Created</span>
            </div>
            {orders.map((order) => (
              <div key={order._id} className="table-row">
                <span>{order.orderId}</span>
                <span>{order.restaurantName}</span>
                <span>{order.itemCount}</span>
                <span>{order.deliveryDistance} km</span>
                <span>{order.isPaid ? "Yes" : "No"}</span>
                <span>{order.isAssigned ? "Yes" : "No"}</span>
                <span>{new Date(order.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel wide output">
        <h2>Output</h2>
        {output && (
          <p className={`output-text ${output.startsWith("✓") ? "success" : output === "No order available" ? "warning" : ""}`}>
            {output}
          </p>
        )}
        {assignedOrder && (
          <div className="assigned-card">
            <div>
              <p className="label">Order ID</p>
              <p className="value">{assignedOrder.orderId}</p>
            </div>
            <div>
              <p className="label">Restaurant</p>
              <p className="value">{assignedOrder.restaurantName}</p>
            </div>
            <div>
              <p className="label">Items</p>
              <p className="value">{assignedOrder.itemCount}</p>
            </div>
            <div>
              <p className="label">Distance</p>
              <p className="value">{assignedOrder.deliveryDistance} km</p>
            </div>
          </div>
        )}
        {!output && !assignedOrder && <p className="muted">Actions and results will appear here</p>}
      </section>
    </div>
  );
}

export default App;
