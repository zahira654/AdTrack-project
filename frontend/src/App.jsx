import { useState, useEffect } from 'react';

function App() {
  // --- ÉTATS (Variables mémoires de React) ---
  const [campaigns, setCampaigns] = useState([]); // Liste des campagnes
  const [title, setTitle] = useState(''); // Champ du formulaire : Titre
  const [platform, setPlatform] = useState('TikTok Ads'); // Champ du formulaire : Plateforme
  const [status, setStatus] = useState('Brouillon');//  On ajoute une variable mémoire pour le statut

  // --- FONCTION 1 : Récupérer les campagnes (GET) ---
  const fetchCampaigns = () => {
    fetch('http://localhost:5000/api/campaigns')
      .then(response => response.json())
      .then(data => setCampaigns(data))
      .catch(error => console.error("Erreur de connexion:", error));
  };

  // Charge les campagnes automatiquement au démarrage
  useEffect(() => {
    fetchCampaigns();
  }, []);

  // --- FONCTION 2 : Ajouter une campagne (POST) ---
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche la page de se recharger

    const newCampaign = { title: title, platform: platform, status: status };

    fetch('http://localhost:5000/api/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCampaign)
    })
    .then(response => response.json())
    .then(() => {
      fetchCampaigns(); // Met à jour la liste affichée
      setTitle(''); // Vide le champ texte après l'envoi
      setStatus('Brouillon'); // On remet les choix par défaut après l'ajout
    })
    .catch(error => console.error("Erreur d'ajout:", error));
  };
  
  // --- FONCTION 3: FONCTION DE MISE À JOUR (UPDATE) ---
  const handleUpdateStatus = (id, newStatus) => {
    fetch(`http://localhost:5000/api/campaigns/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    .then(response => response.json())
    .then(() => fetchCampaigns()) // Recharger la liste après modification
    .catch(error => console.error("Erreur de modification:", error));
  };

  // --- FONCTION 4 : FONCTION DE SUPPRESSION (DELETE) ---
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/campaigns/${id}`, {
      method: 'DELETE'
    })
    .then(() => fetchCampaigns()) // Recharger la liste après suppression
    .catch(error => console.error("Erreur de suppression:", error));
  };

  // -Ajout d'un module analytics : CALCULS DES ANALYTICS (KPIs) ---
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter(c => c.status === 'Active').length;
  const pausedCampaigns = campaigns.filter(c => c.status === 'En pause').length;
  
  // Exemple de répartition par canal principal (TikTok)
  const tiktokCampaigns = campaigns.filter(c => c.platform === 'TikTok Ads').length;

  

  // --- STYLES ULTRA-MINIMALISTES ---
  
  const styles = {
    container: { maxWidth: '1000px', margin: '0 auto', padding: '40px 20px', fontFamily: '"Inter", "Helvetica Neue", sans-serif', color: '#111827' },
    header: { fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px', marginBottom: '30px', borderBottom: '2px solid #111827', paddingBottom: '15px', display: 'flex', justifyBetween: 'space-between', alignItems: 'center' },
    badgeTag: { padding: '4px 8px', fontSize: '11px', fontWeight: 'bold', backgroundColor: '#00F2FE', color: '#111827', marginLeft: '10px' },
    
    // Grille des statistiques
    kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' },
    kpiCard: { backgroundColor: '#ffffff', border: '1px solid #E5E7EB', padding: '20px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' },
    kpiNumber: { fontSize: '28px', fontWeight: '800', margin: '0 0 5px 0', letterSpacing: '-1px' },
    kpiLabel: { fontSize: '12px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '600' },

    formCard: { backgroundColor: '#ffffff', border: '1px solid #E5E7EB', padding: '24px', marginBottom: '40px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' },
    input: { flex: 1, minWidth: '200px', padding: '12px 16px', fontSize: '14px', border: '1px solid #D1D5DB', backgroundColor: '#F9FAFB', outline: 'none' },
    select: { padding: '12px 16px', fontSize: '14px', border: '1px solid #D1D5DB', backgroundColor: '#F9FAFB', cursor: 'pointer' },
    button: { padding: '12px 24px', backgroundColor: '#111827', color: '#ffffff', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    list: { listStyle: 'none', padding: 0, margin: 0 },
    listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#ffffff', border: '1px solid #E5E7EB', borderLeft: '4px solid #111827', marginBottom: '12px' },
    title: { fontSize: '16px', fontWeight: '600', margin: '0 0 4px 0' },
    platform: { fontSize: '13px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '500' },
    statusSelect: { padding: '6px 12px', fontSize: '13px', fontWeight: '600', border: '1px solid #E5E7EB', borderRadius: '4px', cursor: 'pointer', backgroundColor: 'transparent' },
    deleteBtn: { padding: '6px 12px', color: '#EF4444', backgroundColor: 'transparent', border: '1px solid #EF4444', fontSize: '13px', fontWeight: '600', cursor: 'pointer', borderRadius: '4px' },
  };

  return (
    <div style={{ backgroundColor: '#F3F4F6', minHeight: '100vh' }}>
      <div style={styles.container}>
        
        {/* HEADER */}
        <div style={styles.header}>
          <span>AdTrack <span style={{ fontWeight: '400', color: '#6B7280' }}>Workspace</span></span>
          <span style={styles.badgeTag}>ANALYTICS ACTIVE</span>
        </div>
        
        {/* NOUVEAU : SECTION TABLEAU DE BORD (STATISTIQUES) */}
        <div style={styles.kpiGrid}>
          <div style={styles.kpiCard}>
            <p style={styles.kpiNumber}>{totalCampaigns}</p>
            <p style={styles.kpiLabel}>Campagnes globales</p>
          </div>
          <div style={styles.kpiCard}>
            <p style={{...styles.kpiNumber, color: '#10B981'}}>{activeCampaigns}</p>
            <p style={styles.kpiLabel}>Flux Actifs</p>
          </div>
          <div style={styles.kpiCard}>
            <p style={{...styles.kpiNumber, color: '#F59E0B'}}>{pausedCampaigns}</p>
            <p style={styles.kpiLabel}>En sommeil</p>
          </div>
          <div style={styles.kpiCard}>
            <p style={{...styles.kpiNumber, color: '#00F2FE'}}>{tiktokCampaigns}</p>
            <p style={styles.kpiLabel}>Canaux TikTok Ads</p>
          </div>
        </div>
        
        {/* FORMULAIRE */}
        <div style={styles.formCard}>
          <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: '#6B7280', marginTop: 0, marginBottom: '20px' }}>Nouvelle Campagne</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <input 
              type="text" placeholder="Nom de la campagne publicitaire..." 
              value={title} onChange={(e) => setTitle(e.target.value)} required 
              style={styles.input}
            />
            <select value={platform} onChange={(e) => setPlatform(e.target.value)} style={styles.select}>
              <option value="TikTok Ads">TikTok Ads</option>
              <option value="Meta Ads">Meta Ads</option>
              <option value="Google Ads">Google Ads</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={styles.select}>
              <option value="Brouillon">Brouillon</option>
              <option value="Active">Active</option>
              <option value="En pause">En pause</option>
            </select>
            <button type="submit" style={styles.button}>Déployer</button>
          </form>
        </div>

        {/* LISTE */}
        <div>
          <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: '#6B7280', marginBottom: '20px' }}>Vue d'ensemble des flux</h2>
          {campaigns.length === 0 ? (
            <p style={{ color: '#6B7280', fontSize: '14px' }}>Aucune donnée disponible. Initialisez une campagne.</p>
          ) : (
            <ul style={styles.list}>
              {campaigns.map((campagne) => (
                <li key={campagne._id} style={styles.listItem}>
                  <div>
                    <h3 style={styles.title}>{campagne.title}</h3>
                    <span style={styles.platform}>{campagne.platform}</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <select 
                      value={campagne.status} 
                      onChange={(e) => handleUpdateStatus(campagne._id, e.target.value)}
                      style={{...styles.statusSelect, color: campagne.status === 'Active' ? '#10B981' : (campagne.status === 'Brouillon' ? '#6B7280' : '#F59E0B')}}
                    >
                      <option value="Brouillon">Brouillon</option>
                      <option value="Active">Active</option>
                      <option value="En pause">En pause</option>
                    </select>

                    <button onClick={() => handleDelete(campagne._id)} style={styles.deleteBtn}>
                      Retirer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;