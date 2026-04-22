const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/catway');

        console.log(' MongoDB connecté');

    } catch (error) {
        console.error(' Erreur de connexion MongoDB :', error);
        throw error;
    }
};

module.exports = connectDB;