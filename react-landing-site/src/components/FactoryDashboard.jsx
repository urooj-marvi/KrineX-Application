import { useState, useEffect } from 'react';
import { orderAPI, dashboardAPI, batteryAPI, shopkeeperAPI } from '../services/api';
import AddOrderModal from './modals/AddOrderModal';
import AddShopkeeperModal from './modals/AddShopkeeperModal';
import './Dashboard.css';

const FactoryDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [batteries, setBatteries] = useState([]);
  const [shopkeepers, setShopkeepers] = useState([]);
  const [stats, setStats] = useState({
    totalBatteries: 0,
    activeOrders: 0,
    totalShopkeepers: 0,
    totalRevenue: 0
  });
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);
  const [showAddShopkeeperModal, setShowAddShopkeeperModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Battery configuration states
  const [batteryConfig, setBatteryConfig] = useState({
    items: [],
    watts: [],
    cells: [],
    manufacturers: [],
    categories: [],
    bms: [],
    numberOfCells: [],
    volts: [],
    universalQR: [],
    manufacturingType: [],
    warehouse: []
  });
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [configType, setConfigType] = useState('');
  const [configValue, setConfigValue] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [uidCounters, setUidCounters] = useState({
    items: 0,
    watts: 0,
    cells: 0,
    manufacturers: 0,
    categories: 0,
    bms: 0,
    numberOfCells: 0,
    volts: 0,
    universalQR: 0,
    manufacturingType: 0,
    warehouse: 0
  });
  const [viewSelection, setViewSelection] = useState('none');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [ordersRes, statsRes, batteriesRes, shopkeepersRes] = await Promise.all([
        orderAPI.getAll(),
        dashboardAPI.getStats(),
        batteryAPI.getAll(),
        shopkeeperAPI.getAll()
      ]);
      setOrders(ordersRes.data);
      setStats(statsRes.data);
      setBatteries(batteriesRes.data);
      setShopkeepers(shopkeepersRes.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      loadDashboardData();
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    
    try {
      await orderAPI.delete(orderId);
      loadDashboardData();
    } catch (error) {
      alert('Failed to delete order');
    }
  };

  const handleDeleteBattery = async (batteryId) => {
    if (!confirm('Are you sure you want to delete this battery?')) return;
    
    try {
      await batteryAPI.delete(batteryId);
      loadDashboardData();
    } catch (error) {
      alert('Failed to delete battery');
    }
  };

  const handleDeleteShopkeeper = async (shopkeeperId) => {
    if (!confirm('Are you sure you want to delete this shopkeeper?')) return;
    
    try {
      await shopkeeperAPI.delete(shopkeeperId);
      loadDashboardData();
    } catch (error) {
      alert('Failed to delete shopkeeper');
    }
  };

  const handleConfigClick = (type) => {
    setConfigType(type);
    setConfigValue('');
    setEditingIndex(null);
    setShowConfigModal(true);
  };

  const handleCloseConfigModal = () => {
    setShowConfigModal(false);
    setEditingIndex(null);
    setConfigValue('');
  };

  const generateUID = (type) => {
    const nextNumber = uidCounters[type] + 1;
    return String(nextNumber).padStart(2, '0');
  };

  const getCurrentUID = () => {
    if (!configType) return '01';
    const nextNumber = uidCounters[configType] + 1;
    return String(nextNumber).padStart(2, '0');
  };

  const handleSaveConfig = () => {
    if (!configValue.trim()) {
      alert('Please enter a value');
      return;
    }

    if (editingIndex !== null) {
      // Update existing item
      setBatteryConfig(prev => ({
        ...prev,
        [configType]: prev[configType].map((item, idx) => 
          idx === editingIndex ? { ...item, value: configValue } : item
        )
      }));
      
      alert(`${configValue} updated successfully!`);
      setShowConfigModal(false);
      setEditingIndex(null);
      setConfigValue('');
    } else {
      // Add new item
      const uid = generateUID(configType);
      const configItem = {
        uid: uid,
        value: configValue
      };

      setBatteryConfig(prev => ({
        ...prev,
        [configType]: [...prev[configType], configItem]
      }));

      setUidCounters(prev => ({
        ...prev,
        [configType]: prev[configType] + 1
      }));

      // Clear the input field but keep modal open
      setConfigValue('');
      
      // Show success message
      alert(`${configValue} added successfully! You can add more or click Cancel to close.`);
    }
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarOpen && !e.target.closest('.dashboard-sidebar') && !e.target.closest('.menu-toggle')) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [sidebarOpen]);

  const statsDisplay = [
    { label: 'Total Batteries', value: stats.totalBatteries.toLocaleString(), icon: '🔋', color: '#ff6b35', change: '+12%' },
    { label: 'Active Orders', value: stats.activeOrders, icon: '📦', color: '#1e88e5', change: '+8%' },
    { label: 'Shopkeepers', value: stats.totalShopkeepers, icon: '🏪', color: '#4caf50', change: '+5%' },
    { label: 'Revenue', value: `PKR ${(stats.totalRevenue / 1000000).toFixed(1)}M`, icon: '💰', color: '#f7931e', change: '+18%' }
  ];

  const topProducts = [
    { name: 'Li-Ion 12V 100Ah', sales: 450, revenue: 'PKR 38.3M' },
    { name: 'Li-Ion 24V 200Ah', sales: 320, revenue: 'PKR 76.8M' },
    { name: 'Li-Ion 48V 150Ah', sales: 280, revenue: 'PKR 134.4M' }
  ];

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-left">
          <button className="menu-toggle" onClick={(e) => { e.stopPropagation(); setSidebarOpen(!sidebarOpen); }}>
            ☰
          </button>
          <div className="dashboard-logo">
            <h2>🔋 KRINIX</h2>
          </div>
        </div>
        
        <div className="nav-right">
          <div className="user-info">
            <div className="user-avatar">{user?.fullName?.charAt(0) || 'F'}</div>
            <div className="user-details">
              <span className="user-name">{user?.fullName || 'Factory Manager'}</span>
              <span className="user-role">{user?.role?.replace('-', ' ') || 'Factory Manager'}</span>
            </div>
          </div>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        {/* Mobile Overlay */}
        <div className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}></div>
        
        <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <span>Dashboard Menu</span>
            <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>×</button>
          </div>
          <button 
            className={`sidebar-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">📊</span>
            <span>Overview</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => { setActiveTab('inventory'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">🔋</span>
            <span>Inventory</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => { setActiveTab('orders'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">📦</span>
            <span>Orders</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'sales-dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('sales-dashboard'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">🏪</span>
            <span>Sales Dashboard</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => { setActiveTab('analytics'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">📈</span>
            <span>Analytics</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'incetive-pyramid' ? 'active' : ''}`}
            onClick={() => { setActiveTab('incetive-pyramid'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">🏆</span>
            <span>Incetive Pyramid</span>
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
          >
            <span className="btn-icon">⚙️</span>
            <span>Settings</span>
          </button>
        </aside>

        <main className="dashboard-main">
          {activeTab === 'overview' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Dashboard Overview</h1>
                  <p className="subtitle">Welcome back, {user?.fullName || 'Manager'}!</p>
                </div>
                <button className="primary-btn" onClick={() => setShowAddOrderModal(true)}>+ New Order</button>
              </div>
              
              {loading ? (
                <div style={{textAlign: 'center', padding: '3rem'}}>Loading...</div>
              ) : (
                <>
                  <div className="stats-grid">
                    {statsDisplay.map((stat, index) => (
                      <div key={index} className="stat-card">
                        <div className="stat-header">
                          <div className="stat-icon" style={{background: `${stat.color}15`, color: stat.color}}>
                            {stat.icon}
                          </div>
                          <span className="stat-change positive">{stat.change}</span>
                        </div>
                        <div className="stat-body">
                          <h3>{stat.value}</h3>
                          <p>{stat.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="dashboard-grid">
                    <div className="dashboard-card large">
                      <div className="card-header">
                        <h2>Recent Orders</h2>
                        <button className="text-btn">View All →</button>
                      </div>
                      <div className="table-container">
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>Order ID</th>
                              <th>Shopkeeper</th>
                              <th>Battery Type</th>
                              <th>Qty</th>
                              <th>Amount</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {orders.slice(0, 4).map((order) => (
                              <tr key={order.id}>
                                <td><strong>{order.orderId}</strong></td>
                                <td>{order.shopkeeper}</td>
                                <td>{order.batteryName}</td>
                                <td>{order.quantity}</td>
                                <td><strong>PKR {order.amount.toLocaleString()}</strong></td>
                                <td>
                                  <select 
                                    className={`status-badge ${order.status.toLowerCase()}`}
                                    value={order.status}
                                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                                    style={{border: 'none', background: 'transparent', cursor: 'pointer'}}
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                  </select>
                                </td>
                                <td>
                                  <button 
                                    onClick={() => handleDeleteOrder(order.id)}
                                    style={{
                                      background: '#ff4444',
                                      color: 'white',
                                      border: 'none',
                                      padding: '0.4rem 0.8rem',
                                      borderRadius: '6px',
                                      cursor: 'pointer',
                                      fontSize: '0.8rem'
                                    }}
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="dashboard-card">
                      <div className="card-header">
                        <h2>Top Products</h2>
                      </div>
                      <div className="products-list">
                        {topProducts.map((product, index) => (
                          <div key={index} className="product-item">
                            <div className="product-info">
                              <h4>{product.name}</h4>
                              <p>{product.sales} units sold</p>
                            </div>
                            <div className="product-revenue">{product.revenue}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {activeTab === 'inventory' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Inventory</h1>
                  <p className="subtitle">Manage your battery stock</p>
                </div>
              </div>

              {/* Setup Box with Filter Buttons */}
              <div style={{
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '1rem',
                background: '#fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}>
                <h3 style={{
                  margin: '0 0 1rem 0',
                  fontSize: '1.2rem',
                  color: '#333',
                  fontWeight: 600
                }}>Setup</h3>
                <div style={{
                  display: 'flex',
                  gap: '0.8rem',
                  flexWrap: 'wrap'
                }}>
                  <button 
                    onClick={() => handleConfigClick('items')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #ff6b35',
                      borderRadius: '8px',
                      color: '#ff6b35',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Item {batteryConfig.items.length > 0 && `(${batteryConfig.items.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('watts')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #1e88e5',
                      borderRadius: '8px',
                      color: '#1e88e5',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Watt {batteryConfig.watts.length > 0 && `(${batteryConfig.watts.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('cells')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #4caf50',
                      borderRadius: '8px',
                      color: '#4caf50',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Cells {batteryConfig.cells.length > 0 && `(${batteryConfig.cells.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('manufacturers')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #f7931e',
                      borderRadius: '8px',
                      color: '#f7931e',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Manufacturer {batteryConfig.manufacturers.length > 0 && `(${batteryConfig.manufacturers.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('categories')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #9c27b0',
                      borderRadius: '8px',
                      color: '#9c27b0',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Category {batteryConfig.categories.length > 0 && `(${batteryConfig.categories.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('bms')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #00bcd4',
                      borderRadius: '8px',
                      color: '#00bcd4',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    BMS {batteryConfig.bms.length > 0 && `(${batteryConfig.bms.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('numberOfCells')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #ff5722',
                      borderRadius: '8px',
                      color: '#ff5722',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Number of cells {batteryConfig.numberOfCells.length > 0 && `(${batteryConfig.numberOfCells.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('volts')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #607d8b',
                      borderRadius: '8px',
                      color: '#607d8b',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Volts {batteryConfig.volts.length > 0 && `(${batteryConfig.volts.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('universalQR')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #e91e63',
                      borderRadius: '8px',
                      color: '#e91e63',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Universal QR {batteryConfig.universalQR.length > 0 && `(${batteryConfig.universalQR.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('manufacturingType')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #795548',
                      borderRadius: '8px',
                      color: '#795548',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Manufacturing Type {batteryConfig.manufacturingType.length > 0 && `(${batteryConfig.manufacturingType.length})`}
                  </button>
                  <button 
                    onClick={() => handleConfigClick('warehouse')}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fff',
                      border: '2px solid #009688',
                      borderRadius: '8px',
                      color: '#009688',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}>
                    Warehouse {batteryConfig.warehouse.length > 0 && `(${batteryConfig.warehouse.length})`}
                  </button>
                </div>
              </div>

              {/* View Dropdown */}
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginBottom: '1.5rem',
                padding: '0 0.5rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <label style={{fontWeight: 600, color: '#333'}}>View:</label>
                  <select 
                    value={viewSelection}
                    onChange={(e) => setViewSelection(e.target.value)}
                    style={{
                      padding: '0.6rem 1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      background: '#fff'
                    }}
                  >
                    <option value="none">No Selection</option>
                    <option value="items">Items</option>
                    <option value="watts">Watt</option>
                    <option value="cells">Cells</option>
                    <option value="manufacturers">Manufacturer</option>
                    <option value="categories">Category</option>
                    <option value="bms">BMS</option>
                    <option value="numberOfCells">Number of Cells</option>
                    <option value="volts">Volts</option>
                    <option value="universalQR">Universal QR</option>
                    <option value="manufacturingType">Manufacturing Type</option>
                    <option value="warehouse">Warehouse</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div style={{textAlign: 'center', padding: '3rem'}}>Loading...</div>
              ) : (
                <>
                  {/* Configuration View Tables */}
                  {viewSelection !== 'none' && (
                    <div className="dashboard-card" style={{marginBottom: '1.5rem'}}>
                      <div className="card-header">
                        <h2>{viewSelection === 'items' ? 'Items' : viewSelection === 'watts' ? 'Watt' : viewSelection === 'cells' ? 'Cells' : viewSelection === 'manufacturers' ? 'Manufacturer' : viewSelection === 'categories' ? 'Category' : viewSelection === 'bms' ? 'BMS' : viewSelection === 'numberOfCells' ? 'Number of Cells' : viewSelection === 'volts' ? 'Volts' : viewSelection === 'universalQR' ? 'Universal QR' : viewSelection === 'manufacturingType' ? 'Manufacturing Type' : 'Warehouse'} Configuration</h2>
                      </div>
                      <div className="table-container">
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>ID Number</th>
                              <th>{viewSelection === 'items' ? 'Item Name' : viewSelection === 'watts' ? 'Watt Value' : viewSelection === 'cells' ? 'Cell Type' : viewSelection === 'manufacturers' ? 'Manufacturer Name' : viewSelection === 'categories' ? 'Category' : viewSelection === 'bms' ? 'BMS Type' : viewSelection === 'numberOfCells' ? 'Number of Cells' : viewSelection === 'volts' ? 'Voltage' : viewSelection === 'universalQR' ? 'QR Code' : viewSelection === 'manufacturingType' ? 'Type' : 'Warehouse Location'}</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {batteryConfig[viewSelection] && batteryConfig[viewSelection].length > 0 ? (
                              batteryConfig[viewSelection].map((item, index) => (
                                <tr key={index}>
                                  <td><strong>{item.uid}</strong></td>
                                  <td>{item.value}</td>
                                  <td>
                                    <div style={{display: 'flex', gap: '0.5rem'}}>
                                      <button 
                                        onClick={() => {
                                          setConfigType(viewSelection);
                                          setConfigValue(item.value);
                                          setEditingIndex(index);
                                          setShowConfigModal(true);
                                        }}
                                        style={{
                                          background: '#1e88e5',
                                          color: 'white',
                                          border: 'none',
                                          padding: '0.4rem 0.8rem',
                                          borderRadius: '6px',
                                          cursor: 'pointer',
                                          fontSize: '0.8rem'
                                        }}
                                      >
                                        Edit
                                      </button>
                                      <button 
                                        onClick={() => {
                                          if (confirm(`Are you sure you want to delete ${item.value}?`)) {
                                            setBatteryConfig(prev => ({
                                              ...prev,
                                              [viewSelection]: prev[viewSelection].filter((_, i) => i !== index)
                                            }));
                                          }
                                        }}
                                        style={{
                                          background: '#ff4444',
                                          color: 'white',
                                          border: 'none',
                                          padding: '0.4rem 0.8rem',
                                          borderRadius: '6px',
                                          cursor: 'pointer',
                                          fontSize: '0.8rem'
                                        }}
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan="3" style={{textAlign: 'center', padding: '2rem', color: '#999'}}>
                                  No data available. Click the setup buttons above to add {viewSelection}.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
          {activeTab === 'sales-dashboard' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Sales Dashboard</h1>
                  <p className="subtitle">Manage all user types</p>
                </div>
              </div>

              {/* Setup Box with Buttons */}
              <div style={{
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '1rem',
                background: '#fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}>
                <h3 style={{
                  margin: '0 0 1rem 0',
                  fontSize: '1.2rem',
                  color: '#333',
                  fontWeight: 600
                }}>Setup</h3>
                <div style={{
                  display: 'flex',
                  gap: '0.8rem',
                  flexWrap: 'wrap'
                }}>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #ff6b35',
                    borderRadius: '8px',
                    color: '#ff6b35',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Add Shopkeeper
                  </button>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #1e88e5',
                    borderRadius: '8px',
                    color: '#1e88e5',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Add Installer
                  </button>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #4caf50',
                    borderRadius: '8px',
                    color: '#4caf50',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Add Franchise
                  </button>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #f7931e',
                    borderRadius: '8px',
                    color: '#f7931e',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Add End-Consumer
                  </button>
                </div>
              </div>

              {loading ? (
                <div style={{textAlign: 'center', padding: '3rem'}}>Loading...</div>
              ) : (
                <div className="dashboard-card">
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Shop Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>City</th>
                          <th>Total Orders</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {shopkeepers.map((shopkeeper) => (
                          <tr key={shopkeeper.id}>
                            <td><strong>{shopkeeper.name}</strong></td>
                            <td>{shopkeeper.email}</td>
                            <td>{shopkeeper.phone}</td>
                            <td><span className="status-badge shipped">{shopkeeper.city}</span></td>
                            <td>{shopkeeper.totalOrders} orders</td>
                            <td>
                              <button 
                                onClick={() => handleDeleteShopkeeper(shopkeeper.id)}
                                style={{
                                  background: '#ff4444',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.4rem 0.8rem',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  fontSize: '0.8rem'
                                }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <div className="main-header">
                <div>
                  <h1>All Orders</h1>
                  <p className="subtitle">Manage all battery orders</p>
                </div>
                <button className="primary-btn" onClick={() => setShowAddOrderModal(true)}>+ New Order</button>
              </div>

              {loading ? (
                <div style={{textAlign: 'center', padding: '3rem'}}>Loading...</div>
              ) : (
                <div className="dashboard-card">
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Date</th>
                          <th>Shopkeeper</th>
                          <th>Battery Type</th>
                          <th>Quantity</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id}>
                            <td><strong>{order.orderId}</strong></td>
                            <td>{order.date}</td>
                            <td>{order.shopkeeper}</td>
                            <td>{order.batteryName}</td>
                            <td>{order.quantity}</td>
                            <td><strong>PKR {order.amount.toLocaleString()}</strong></td>
                            <td>
                              <select 
                                className={`status-badge ${order.status.toLowerCase()}`}
                                value={order.status}
                                onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                                style={{border: 'none', background: 'transparent', cursor: 'pointer'}}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                            <td>
                              <button 
                                onClick={() => handleDeleteOrder(order.id)}
                                style={{
                                  background: '#ff4444',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.4rem 0.8rem',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  fontSize: '0.8rem'
                                }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Analytics & Reports</h1>
                  <p className="subtitle">Business insights and performance metrics</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon" style={{background: '#ff6b3515', color: '#ff6b35'}}>
                      📈
                    </div>
                    <span className="stat-change positive">+15%</span>
                  </div>
                  <div className="stat-body">
                    <h3>PKR {(stats.totalRevenue / 1000000).toFixed(1)}M</h3>
                    <p>Total Revenue</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon" style={{background: '#1e88e515', color: '#1e88e5'}}>
                      📊
                    </div>
                    <span className="stat-change positive">+8%</span>
                  </div>
                  <div className="stat-body">
                    <h3>{orders.length}</h3>
                    <p>Total Orders</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon" style={{background: '#4caf5015', color: '#4caf50'}}>
                      ✅
                    </div>
                    <span className="stat-change positive">+12%</span>
                  </div>
                  <div className="stat-body">
                    <h3>{orders.filter(o => o.status === 'Delivered').length}</h3>
                    <p>Completed Orders</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon" style={{background: '#f7931e15', color: '#f7931e'}}>
                      ⏳
                    </div>
                    <span className="stat-change positive">-5%</span>
                  </div>
                  <div className="stat-body">
                    <h3>{orders.filter(o => o.status === 'Pending').length}</h3>
                    <p>Pending Orders</p>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="dashboard-card">
                  <div className="card-header">
                    <h2>Sales by City</h2>
                  </div>
                  <div className="products-list">
                    {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'].map((city, index) => {
                      const cityOrders = shopkeepers.filter(s => s.city === city).reduce((sum, s) => sum + s.totalOrders, 0);
                      return (
                        <div key={index} className="product-item">
                          <div className="product-info">
                            <h4>{city}</h4>
                            <p>{cityOrders} orders</p>
                          </div>
                          <div className="product-revenue">
                            <div style={{
                              width: '100px',
                              height: '8px',
                              background: '#f0f0f0',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                width: `${(cityOrders / 50) * 100}%`,
                                height: '100%',
                                background: '#ff6b35'
                              }}></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-header">
                    <h2>Order Status Distribution</h2>
                  </div>
                  <div className="products-list">
                    {['Pending', 'Shipped', 'Delivered'].map((status, index) => {
                      const count = orders.filter(o => o.status === status).length;
                      const percentage = orders.length > 0 ? (count / orders.length * 100).toFixed(0) : 0;
                      return (
                        <div key={index} className="product-item">
                          <div className="product-info">
                            <h4>{status}</h4>
                            <p>{count} orders</p>
                          </div>
                          <div className="product-revenue" style={{fontSize: '1.5rem'}}>
                            {percentage}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <h2>Top Performing Shopkeepers</h2>
                </div>
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Shopkeeper</th>
                        <th>City</th>
                        <th>Total Orders</th>
                        <th>Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shopkeepers
                        .sort((a, b) => b.totalOrders - a.totalOrders)
                        .slice(0, 5)
                        .map((shopkeeper, index) => (
                          <tr key={shopkeeper.id}>
                            <td><strong>#{index + 1}</strong></td>
                            <td>{shopkeeper.name}</td>
                            <td><span className="status-badge shipped">{shopkeeper.city}</span></td>
                            <td>{shopkeeper.totalOrders}</td>
                            <td>
                              <span className="status-badge delivered">
                                {index === 0 ? '🏆 Top' : index === 1 ? '🥈 2nd' : index === 2 ? '🥉 3rd' : 'Good'}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'incetive-pyramid' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Incetive Pyramid</h1>
                  <p className="subtitle">Performance-based rewards and incetives</p>
                </div>
              </div>

              {/* Setup Box with Filter Buttons */}
              <div style={{
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '1rem',
                background: '#fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}>
                <h3 style={{
                  margin: '0 0 1rem 0',
                  fontSize: '1.2rem',
                  color: '#333',
                  fontWeight: 600
                }}>Setup</h3>
                <div style={{
                  display: 'flex',
                  gap: '0.8rem',
                  flexWrap: 'wrap'
                }}>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #ff6b35',
                    borderRadius: '8px',
                    color: '#ff6b35',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Incetive Installer
                  </button>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #1e88e5',
                    borderRadius: '8px',
                    color: '#1e88e5',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Incetive Shopkeeper
                  </button>
                  <button style={{
                    padding: '0.6rem 1.2rem',
                    background: '#fff',
                    border: '2px solid #4caf50',
                    borderRadius: '8px',
                    color: '#4caf50',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}>
                    Incetive Franchise
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <div className="main-header">
                <div>
                  <h1>Settings</h1>
                  <p className="subtitle">Manage your account and preferences</p>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="dashboard-card">
                  <div className="card-header">
                    <h2>Profile Information</h2>
                  </div>
                  <div style={{padding: '1rem 0'}}>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333'}}>
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={user?.fullName || ''}
                        readOnly
                        style={{
                          width: '100%',
                          padding: '0.8rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: '#f8f9fa'
                        }}
                      />
                    </div>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333'}}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={user?.email || ''}
                        readOnly
                        style={{
                          width: '100%',
                          padding: '0.8rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: '#f8f9fa'
                        }}
                      />
                    </div>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333'}}>
                        Role
                      </label>
                      <input
                        type="text"
                        value={user?.role?.replace('-', ' ') || 'Factory Manager'}
                        readOnly
                        style={{
                          width: '100%',
                          padding: '0.8rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: '#f8f9fa',
                          textTransform: 'capitalize'
                        }}
                      />
                    </div>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333'}}>
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={user?.companyName || 'N/A'}
                        readOnly
                        style={{
                          width: '100%',
                          padding: '0.8rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: '#f8f9fa'
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-header">
                    <h2>System Information</h2>
                  </div>
                  <div className="products-list">
                    <div className="product-item">
                      <div className="product-info">
                        <h4>Total Batteries</h4>
                        <p>In inventory</p>
                      </div>
                      <div className="product-revenue">{batteries.length}</div>
                    </div>
                    <div className="product-item">
                      <div className="product-info">
                        <h4>Total Orders</h4>
                        <p>All time</p>
                      </div>
                      <div className="product-revenue">{orders.length}</div>
                    </div>
                    <div className="product-item">
                      <div className="product-info">
                        <h4>Total Shopkeepers</h4>
                        <p>Registered</p>
                      </div>
                      <div className="product-revenue">{shopkeepers.length}</div>
                    </div>
                    <div className="product-item">
                      <div className="product-info">
                        <h4>System Status</h4>
                        <p>All systems operational</p>
                      </div>
                      <div className="product-revenue">
                        <span className="status-badge delivered">✓ Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <h2>Preferences</h2>
                </div>
                <div style={{padding: '1rem 0'}}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <h4 style={{margin: '0 0 0.3rem 0'}}>Email Notifications</h4>
                      <p style={{margin: 0, color: '#666', fontSize: '0.9rem'}}>Receive order updates via email</p>
                    </div>
                    <label style={{
                      position: 'relative',
                      display: 'inline-block',
                      width: '50px',
                      height: '24px'
                    }}>
                      <input type="checkbox" defaultChecked style={{opacity: 0, width: 0, height: 0}} />
                      <span style={{
                        position: 'absolute',
                        cursor: 'pointer',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: '#4caf50',
                        borderRadius: '24px',
                        transition: '0.4s'
                      }}></span>
                    </label>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <h4 style={{margin: '0 0 0.3rem 0'}}>SMS Alerts</h4>
                      <p style={{margin: 0, color: '#666', fontSize: '0.9rem'}}>Get SMS for urgent updates</p>
                    </div>
                    <label style={{
                      position: 'relative',
                      display: 'inline-block',
                      width: '50px',
                      height: '24px'
                    }}>
                      <input type="checkbox" defaultChecked style={{opacity: 0, width: 0, height: 0}} />
                      <span style={{
                        position: 'absolute',
                        cursor: 'pointer',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: '#4caf50',
                        borderRadius: '24px',
                        transition: '0.4s'
                      }}></span>
                    </label>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px'
                  }}>
                    <div>
                      <h4 style={{margin: '0 0 0.3rem 0'}}>Auto-refresh Dashboard</h4>
                      <p style={{margin: 0, color: '#666', fontSize: '0.9rem'}}>Automatically update stats every 30s</p>
                    </div>
                    <label style={{
                      position: 'relative',
                      display: 'inline-block',
                      width: '50px',
                      height: '24px'
                    }}>
                      <input type="checkbox" style={{opacity: 0, width: 0, height: 0}} />
                      <span style={{
                        position: 'absolute',
                        cursor: 'pointer',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: '#ccc',
                        borderRadius: '24px',
                        transition: '0.4s'
                      }}></span>
                    </label>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {showAddOrderModal && (
        <AddOrderModal 
          onClose={() => setShowAddOrderModal(false)}
          onSuccess={loadDashboardData}
        />
      )}

      {showAddShopkeeperModal && (
        <AddShopkeeperModal 
          onClose={() => setShowAddShopkeeperModal(false)}
          onSuccess={loadDashboardData}
        />
      )}

      {/* Battery Configuration Modal */}
      {showConfigModal && (
        <div className="modal-overlay" onClick={handleCloseConfigModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Breadcrumb */}
            <div style={{
              padding: '0.5rem 1.5rem',
              background: '#f5f5f5',
              borderBottom: '1px solid #e0e0e0',
              fontSize: '0.9rem',
              color: '#666',
              fontWeight: 500
            }}>
              Inventory / {configType === 'items' ? 'Item' : configType === 'watts' ? 'Watt' : configType === 'cells' ? 'Cells' : configType === 'manufacturers' ? 'Manufacturer' : configType === 'categories' ? 'Category' : configType === 'bms' ? 'BMS' : configType === 'numberOfCells' ? 'Number of Cells' : configType === 'volts' ? 'Volts' : configType === 'universalQR' ? 'Universal QR' : configType === 'manufacturingType' ? 'Manufacturing Type' : 'Warehouse'}
            </div>
            
            <div className="modal-header">
              <h2>{editingIndex !== null ? 'Edit' : 'Add'} {configType === 'items' ? 'Item' : configType === 'watts' ? 'Watt' : configType === 'cells' ? 'Cells' : configType === 'manufacturers' ? 'Manufacturer' : configType === 'categories' ? 'Category' : configType === 'bms' ? 'BMS' : configType === 'numberOfCells' ? 'Number of Cells' : configType === 'volts' ? 'Volts' : configType === 'universalQR' ? 'Universal QR' : configType === 'manufacturingType' ? 'Manufacturing Type' : 'Warehouse'}</h2>
              <button className="close-btn" onClick={handleCloseConfigModal}>×</button>
            </div>

            <div className="modal-form">
              {configType === 'items' ? (
                <div>
                  <h3 style={{marginBottom: '1rem', color: '#333'}}>Create Item from Configuration</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Watt</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Watt</option>
                      {batteryConfig.watts.map((w, i) => <option key={i} value={w.value}>{w.value} (UID: {w.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Cells</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Cells</option>
                      {batteryConfig.cells.map((c, i) => <option key={i} value={c.value}>{c.value} (UID: {c.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Manufacturer</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Manufacturer</option>
                      {batteryConfig.manufacturers.map((m, i) => <option key={i} value={m.value}>{m.value} (UID: {m.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Category</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Category</option>
                      {batteryConfig.categories.map((c, i) => <option key={i} value={c.value}>{c.value} (UID: {c.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select BMS</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose BMS</option>
                      {batteryConfig.bms.map((b, i) => <option key={i} value={b.value}>{b.value} (UID: {b.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Number of Cells</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Number of Cells</option>
                      {batteryConfig.numberOfCells.map((n, i) => <option key={i} value={n.value}>{n.value} (UID: {n.uid})</option>)}
                    </select>
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Select Volts</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e0e0e0', borderRadius: '8px'}}>
                      <option value="">Choose Volts</option>
                      {batteryConfig.volts.map((v, i) => <option key={i} value={v.value}>{v.value} (UID: {v.uid})</option>)}
                    </select>
                  </div>
                </div>
              ) : (
                <div>
                  {/* UID Display */}
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '1rem 1.5rem',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '1rem',
                      fontWeight: 600
                    }}>
                      ID Number:
                    </div>
                    <div style={{
                      color: '#fff',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      letterSpacing: '2px',
                      fontFamily: 'monospace'
                    }}>
                      {getCurrentUID()}
                    </div>
                  </div>

                  <div className="form-group">
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem'
                    }}>
                      <label style={{
                        minWidth: '150px',
                        fontWeight: 600,
                        margin: 0
                      }}>
                        {configType === 'manufacturingType' ? 'Manufacturing Type' : `Enter ${configType === 'watts' ? 'Watt Value' : configType === 'cells' ? 'Cell Type' : configType === 'manufacturers' ? 'Manufacturer Name' : configType === 'categories' ? 'Category' : configType === 'bms' ? 'BMS Type' : configType === 'numberOfCells' ? 'Number of Cells' : configType === 'volts' ? 'Voltage' : configType === 'universalQR' ? 'Universal QR' : 'Warehouse'}`}:
                      </label>
                      {configType === 'manufacturingType' ? (
                        <select
                          value={configValue}
                          onChange={(e) => setConfigValue(e.target.value)}
                          style={{
                            flex: 1,
                            padding: '0.8rem',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            fontSize: '1rem'
                          }}
                        >
                          <option value="">Select Type</option>
                          <option value="Assembled">Assembled</option>
                          <option value="Unassembled">Unassembled</option>
                        </select>
                      ) : (
                        <input
                          type="text"
                          placeholder={`e.g., ${configType === 'watts' ? '1000W' : configType === 'cells' ? 'Lithium-Ion' : configType === 'manufacturers' ? 'AGS' : configType === 'categories' ? '12V' : configType === 'bms' ? 'Smart BMS' : configType === 'numberOfCells' ? '4' : configType === 'volts' ? '12V' : configType === 'universalQR' ? 'QR-12345' : 'Warehouse 1'}`}
                          value={configValue}
                          onChange={(e) => setConfigValue(e.target.value)}
                          style={{
                            flex: 1,
                            padding: '0.8rem',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            fontSize: '1rem'
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={handleCloseConfigModal} 
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  onClick={handleSaveConfig} 
                  className="btn-primary"
                >
                  {editingIndex !== null ? 'Update' : (configType === 'items' ? 'Create Item' : 'Add')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FactoryDashboard;
