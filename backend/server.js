const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // 1. On importe Mongoose

const app = express();
app.use(cors());
app.use(express.json());

// 2. Connexion à ta base MongoDB locale (on l'appelle "adtrack_db")
mongoose.connect('mongodb://127.0.0.1:27017/adtrack_db')
  .then(() => console.log('✅ Connecté à la base de données MongoDB !'))
  .catch((err) => console.error('❌ Erreur de connexion MongoDB :', err));

// 3. Création du "Modèle" de données (comment une campagne doit être structurée)
const campaignSchema = new mongoose.Schema({
    title: String,
    platform: String,
    status: { type: String, default: "Brouillon" }
});
const Campaign = mongoose.model('Campaign', campaignSchema);

// --- ROUTES API ---

// [READ] Route GET : Récupérer toutes les campagnes : Récupérer toutes les campagnes
app.get('/api/campaigns', async (req, res) => {
    const campaigns = await Campaign.find(); // Cherche tout dans la DB
    res.json(campaigns);
});

// / [CREATE] Route POST : Ajouter une nouvelle campagne
app.post('/api/campaigns', async (req, res) => {
    const newCampaign = new Campaign({
        title: req.body.title,
        platform: req.body.platform,
        status: req.body.status
    });
    await newCampaign.save(); // Sauvegarde dans la DB
    res.status(201).json(newCampaign);
});

// // [UPDATE] Route PUT : Modifier le statut d'une campagne existante
app.put('/api/campaigns/:id', async (req, res) => {
    const updatedCampaign = await Campaign.findByIdAndUpdate(
        req.params.id, 
        { status: req.body.status }, 
        { new: true }
    );
    res.json(updatedCampaign);
});

// [DELETE] Route DELETE : Supprimer une campagne
app.delete('/api/campaigns/:id', async (req, res) => {
    await Campaign.findByIdAndDelete(req.params.id);
    res.json({ message: "Campagne supprimée" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Le serveur tourne sur http://localhost:${PORT}`);
});





