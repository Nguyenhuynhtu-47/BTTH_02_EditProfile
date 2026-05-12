require('dotenv').config();

const express = require('express');

const cors = require('cors');

const sequelize =
    require('./config/db');

const profileRoutes =
    require('./routes/profileRoutes');

const app = express();

app.use(cors());

app.use(express.json());

app.use('/api', profileRoutes);

sequelize.sync()
    .then(() => {

        console.log('Database connected');

        app.listen(
            process.env.PORT,
            () => {

                console.log(
                    `Server running on port ${process.env.PORT}`
                );
            }
        );

    })
    .catch((error) => {
        console.log(error);
    });