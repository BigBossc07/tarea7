import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Auth State
  const [token, setToken] = useState(localStorage.getItem('mario_token') || null);
  const [isLoginView, setIsLoginView] = useState(true);
  
  // Data State
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State (Create / Edit)
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', tipo: '', estado: 'Funcional' });
  const [authForm, setAuthForm] = useState({ nombre: '', email: '', password: '' });

  // Fetch items whenever token exists
  useEffect(() => {
    if (token) fetchEquipos();
  }, [token]);

  const fetchEquipos = () => {
    setLoading(true);
    fetch('http://localhost:3006/api/equipos')
      .then(res => {
        if (!res.ok) throw new Error('GAME OVER: Error de conexión.');
        return res.json();
      })
      .then(data => {
        setEquipos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const endpoint = isLoginView ? '/login' : '/register';
    
    try {
      const res = await fetch(`http://localhost:3006/api${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm)
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Error en autenticación');
      
      if (isLoginView) {
        localStorage.setItem('mario_token', data.token);
        setToken(data.token);
      } else {
        alert('🌟 ¡Jugador Registrado! Ahora inicia sesión.');
        setIsLoginView(true);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = () => {
    localStorage.removeItem('mario_token');
    setToken(null);
    setEquipos([]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este ítem? 🔥 BOOM!')) return;
    try {
      const res = await fetch(`http://localhost:3006/api/equipos/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Error al eliminar');
      fetchEquipos();
    } catch (err) {
      alert(err.message);
    }
  };

  const openCreateModal = () => {
    setFormData({ nombre: '', tipo: '', estado: 'Funcional' });
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setFormData({ 
      nombre: item.raw_nombre || '', 
      tipo: item.raw_tipo || '', 
      estado: item.raw_estado || 'Funcional' 
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    const isEditing = editingId !== null;
    const endpoint = isEditing ? `/${editingId}` : '';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(`http://localhost:3006/api/equipos${endpoint}`, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Error al guardar');
      }
      setShowModal(false);
      fetchEquipos();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredEquipos = equipos.filter(e => 
    (e.ITEM_NAME || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (e.raw_nombre || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="title-banner">
        <h1>🌟 SUPER ITEM BROS 🌟</h1>
        <p style={{ fontSize: '10px', marginTop: '10px' }}>WORLD INVENTORY SYSTEM</p>
      </div>

      {error && <div className="error-message">💀 {error}</div>}

      {!token ? (
        // --- VISTA DE LOGIN / REGISTRO ---
        <div className="auth-container">
          <h2>{isLoginView ? 'INSERT COIN (LOGIN)' : 'NEW PLAYER (REGISTER)'}</h2>
          <form onSubmit={handleAuthSubmit}>
            {!isLoginView && (
              <div className="input-group">
                <label>PLAYER NAME</label>
                <input 
                  type="text" required className="pixel-input"
                  value={authForm.nombre}
                  onChange={(e) => setAuthForm({...authForm, nombre: e.target.value})}
                />
              </div>
            )}
            <div className="input-group">
              <label>EMAIL</label>
              <input 
                type="email" required className="pixel-input"
                value={authForm.email}
                onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>PASSWORD</label>
              <input 
                type="password" required className="pixel-input"
                value={authForm.password}
                onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
              />
            </div>
            <button type="submit" className="pixel-btn">
              {isLoginView ? 'START GAME' : 'JOIN GAME'}
            </button>
          </form>
          <div className="auth-toggle" onClick={() => setIsLoginView(!isLoginView)}>
            {isLoginView ? "Don't have a player? Register here" : "Already a player? Login here"}
          </div>
        </div>
      ) : (
        // --- VISTA PRINCIPAL (GESTIÓN) ---
        <>
          <div className="toolbar">
            <div className="search-box">
              <input 
                type="text" 
                className="pixel-input" 
                placeholder="🔍 SEARCH ITEM..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="toolbar-actions">
              <button className="pixel-btn secondary small" onClick={openCreateModal}>+ ADD ITEM 🍄</button>
              <button className="pixel-btn danger small" onClick={logout}>LOGOUT 🚪</button>
            </div>
          </div>

          {loading && <div className="loading">LOADING LEVEL...</div>}

          <div className="grid-container">
            {!loading && filteredEquipos.length === 0 && (
              <div className="card">
                <h2 className="item-name">NO ITEMS FOUND!</h2>
                <p className="details">The princess is in another castle.</p>
              </div>
            )}

            {!loading && filteredEquipos.map((equipo) => (
              <div key={equipo.id || equipo.WORLD_STAGE} className="card">
                <div className="card-header">
                  <span className="stage-badge">{equipo.WORLD_STAGE}</span>
                  <span style={{ fontSize: '10px' }}>{equipo.CONNECTION}</span>
                </div>
                
                <h2 className="item-name">{equipo.ITEM_NAME}</h2>
                
                <div className="details">
                  <div className="detail-row">
                    <span className="label">RANK</span>
                    <span className="value">{equipo.RANKING}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">HP</span>
                    <span className="value">{equipo.HP_LIFE}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">CAT</span>
                    <span className="value">{equipo.CATEGORY}</span>
                  </div>
                </div>

                <div className="card-actions">
                  {/* Botones de Editar y Eliminar */}
                  <button className="pixel-btn secondary small" onClick={() => openEditModal(equipo)}>EDIT 🛠️</button>
                  <button className="pixel-btn danger small" onClick={() => handleDelete(equipo.id)}>DEL 🔥</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* --- MODAL PARA CREAR/EDITAR --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingId ? '🛠️ EDIT POWER-UP' : '🍄 NEW POWER-UP'}</h2>
            <form onSubmit={handleSaveItem}>
              <div className="input-group">
                <label>ITEM NAME</label>
                <input 
                  type="text" required className="pixel-input"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>TYPE / CATEGORY</label>
                <input 
                  type="text" className="pixel-input" placeholder="Ej: Monitor, Teclado..."
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>STATUS / HP</label>
                <input 
                  type="text" className="pixel-input" placeholder="Ej: Funcional, Malo..."
                  value={formData.estado}
                  onChange={(e) => setFormData({...formData, estado: e.target.value})}
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="pixel-btn secondary">SAVE 💾</button>
                <button type="button" className="pixel-btn danger" onClick={() => setShowModal(false)}>CANCEL ❌</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="footer">
        PIPE SYSTEM - BACKEND PORT 3006 CONNECTED
      </div>
    </div>
  );
}

export default App;
