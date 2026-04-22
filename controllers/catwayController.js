const catwayController = {};
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/catways.json');

const readData = () => {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
};

const writeData = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

//  GET ALL
catwayController.getAllCatways = (req, res) => {
    const catways = readData();
    res.status(200).json(catways);
};

// GET BY ID
catwayController.getCatwayById = (req, res) => {
    const id = parseInt(req.params.id);
    const catways = readData();

    const catway = catways.find(c => c.id === id);

    if (!catway) {
        return res.status(404).json({ error: "Catway non trouvé" });
    }

    res.status(200).json(catway);
};

//  CREATE
catwayController.createCatway = (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ error: "Champs requis" });
    }

    const catways = readData();

    const newCatway = {
        id: catways.length ? catways[catways.length - 1].id + 1 : 1,
        name,
        description
    };

    catways.push(newCatway);
    writeData(catways);

    res.status(201).json(newCatway);
};

//  UPDATE
catwayController.updateCatway = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;

    const catways = readData();
    const catway = catways.find(c => c.id === id);

    if (!catway) {
        return res.status(404).json({ error: "Catway non trouvé" });
    }

    if (name) catway.name = name;
    if (description) catway.description = description;

    writeData(catways);

    res.status(200).json(catway);
};

//  DELETE
catwayController.deleteCatway = (req, res) => {
    const id = parseInt(req.params.id);
    let catways = readData();

    const index = catways.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Catway non trouvé" });
    }

    catways.splice(index, 1);
    writeData(catways);

    res.status(200).json({ message: "Supprimé avec succès" });
};

module.exports = catwayController;