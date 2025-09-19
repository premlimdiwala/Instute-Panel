require('dotenv').config();
const express = require('express');

const port = 8001;
const app = express();
const db = require('./config/db');
const passport = require('passport');
const passportjwt = require('./config/passport-jwt');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');


app.use(express.urlencoded());
// swagger
const options = {
    definition: {
        openapi: '3.0.0', // Swagger version
        info: {
            title: 'CMS',
            version: '1.0.0',
            description: 'This is the documentation of My Node.js API',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],

        servers: [
            {
                url: 'http://localhost:8001/api/', // Replace with your API URL
            },
        ],
    },
    // Path to the API docs
    apis: ['./routes/api/v1/*.js'], // files containing annotations for the Swagger docs
};
const swaggerSpec = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));



app.use(session({
    name: "JWTsession",
    secret: "jwtADMIN",
    resave: true,
    saveUninitialized: true,
    cookie: {
        maxAge: 100 * 60 * 60
    }
}))
app.use(express.json());
app.use(passport.initialize());
app.use(passport.session());
app.use(cookieParser());
app.use("/api", require('./routes/api/v1/index'));
app.listen(port, (err) => {
    err ? console.log(err) : console.log("Server Is Running On Port", port);
})