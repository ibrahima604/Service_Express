const express = require('express');
const cors = require('cors');
const helmet = require('helmet')();
const userRoutes = require('./routes/user.routes');
const serviceRoutes = require('./routes/service.routes');
const adminRoutes = require('./routes/admin.routes');
const authRoutes = require('./routes/auth.routes');
const errorMiddleware = require('./middlewares/error.middleware');

require("dotenv").config();



const app = express();
app.use(cors());
app.use(express.json());
app.use(helmet());
// Utilisation des routes
// Préfixe des routes API
app.use('/api/users', userRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/auth', authRoutes);



app.get('/',(req,res)=>{
    res.json({message:'Bienvenue sur le serveur Express!'});
});
app.use(errorMiddleware);

module.exports = app;