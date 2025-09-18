const express = require('express');
const cors = require('cors');
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
const port = 3000;

const swaggerDocument = YAML.load('./openapi.yaml');

// Middleware
app.use(cors());
app.use(express.json());

// Ruta para la documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rutas existentes (las mantendremos)
app.use('/api/users', require('./routes/user'));
app.use('/api/students', require('./routes/student'));

// Nuevas rutas para el blog
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/blog/users', require('./src/routes/userRoutes'));
app.use('/api/blog/messages', require('./src/routes/messageRoutes'));
app.use('/api/blog/follows', require('./src/routes/followRoutes'));

// Ruta de estado
app.get('/status', (req, res) => {
  const status = {"status": "running desde Peru Kawabonga"};
  res.status(200).json(status);
});

// Ruta principal
app.get('/', (req, res) => {
  res.json({ message: 'API de Blog funcionando correctamente' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`Documentación de la API disponible en http://localhost:${port}/api-docs`);
});



