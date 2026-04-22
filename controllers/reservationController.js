const reservationController = {};
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/reservations.json');

//  Lecture sécurisée
const readData = () => {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

//  Écriture
const writeData = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};


//  GET ALL
reservationController.getAllReservations = (req, res) => {
    const reservations = readData();
    res.status(200).json(reservations);
};


//  GET BY ID

reservationController.getReservationById = (req, res) => {
    const id = parseInt(req.params.id);
    const reservations = readData();

    const reservation = reservations.find(r => r.id === id);

    if (!reservation) {
        return res.status(404).json({ error: "Réservation non trouvée" });
    }

    res.status(200).json(reservation);
};


//  CREATE

reservationController.createReservation = (req, res) => {
    const { catwayId, userId, date } = req.body;

    // Validation
    if (!catwayId || !userId || !date) {
        return res.status(400).json({
            error: "catwayId, userId et date sont requis"
        });
    }

    const reservations = readData();

    const newReservation = {
        id: reservations.length
            ? reservations[reservations.length - 1].id + 1
            : 1,
        catwayId,
        userId,
        date
    };

    reservations.push(newReservation);
    writeData(reservations);

    res.status(201).json(newReservation);
};


//  UPDATE 

reservationController.updateReservation = (req, res) => {
    const id = parseInt(req.params.id);
    const { catwayId, userId, date } = req.body;

    const reservations = readData();

    const reservation = reservations.find(r => r.id === id);

    if (!reservation) {
        return res.status(404).json({ error: "Réservation non trouvée" });
    }

    // Update partiel (plus propre)
    if (catwayId) reservation.catwayId = catwayId;
    if (userId) reservation.userId = userId;
    if (date) reservation.date = date;

    writeData(reservations);

    res.status(200).json(reservation);
};

//  DELETE
reservationController.deleteReservation = (req, res) => {
    const id = parseInt(req.params.id);
    let reservations = readData();

    const index = reservations.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Réservation non trouvée" });
    }

    reservations.splice(index, 1);
    writeData(reservations);

    res.status(200).json({
        message: `Réservation ${id} supprimée avec succès`
    });
};

module.exports = reservationController;