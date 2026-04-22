const userController = {};
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/users.json');

const readData = () => {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeData = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// GET ALL
userController.getAllUsers = (req, res) => {
    const users = readData();
    res.status(200).json(users);
};

// GET BY ID
userController.getUserById = (req, res) => {
    const id = parseInt(req.params.id);
    const users = readData();

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.status(200).json(user);
};

// CREATE
userController.createUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Champs requis" });
    }

    const users = readData();

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        password: hashedPassword
    };

    users.push(newUser);
    writeData(users);

    res.status(201).json(newUser);
};

// UPDATE
userController.updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const users = readData();

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    writeData(users);

    res.status(200).json(user);
};

// DELETE
userController.deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const users = readData();

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    users.splice(index, 1);
    writeData(users);

    res.status(200).json({ message: "Utilisateur supprimé" });
};


const jwt = require('jsonwebtoken');

userController.login = async (req, res) => {
    const { email, password } = req.body;

    const users = readData();
    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    const token = jwt.sign(
        { email: user.email, id: user.id },
        process.env.JWT_SECRET || 'secretkey',
        { expiresIn: '1h' }
    );

    res.json({ token });
};


const bcrypt = require('bcrypt');

const createDefaultUser = async () => {
    const users = readData();

    const exists = users.find(u => u.email === 'admin@test.com');

    if (!exists) {
        const hashedPassword = await bcrypt.hash('admin123', 10);

        const newUser = {
            id: users.length ? users[users.length - 1].id + 1 : 1,
            name: 'Admin',
            email: 'admin@test.com',
            password: hashedPassword
        };

        users.push(newUser);
        writeData(users);

        console.log('Utilisateur par défaut créé');
    }
};

createDefaultUser();

module.exports = userController;

