require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const Pelicula = sequelize.define('Pelicula', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  titulo: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  anio: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'peliculas',
  timestamps: false
});

const Actor = sequelize.define('Actor', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  fecha_nacimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
}, {
  tableName: 'actores',
  timestamps: false
});

const PeliculasActores = sequelize.define('PeliculasActores', {
  pelicula_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Pelicula,
      key: 'id'
    }
  },
  actor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Actor,
      key: 'id'
    }
  }
}, {
  tableName: 'peliculas_actores',
  timestamps: false
});

Pelicula.belongsToMany(Actor, {
  through: PeliculasActores,
  foreignKey: 'pelicula_id',
  otherKey: 'actor_id'
});

Actor.belongsToMany(Pelicula, {
  through: PeliculasActores,
  foreignKey: 'actor_id',
  otherKey: 'pelicula_id'
});

app.get('/', (req, res) => {
  res.send('Servidor funcionando con Sequelize y relaciones N-N');
});

// GET /peliculas
app.get('/peliculas', async (req, res) => {
  try {
    const peliculas = await Pelicula.findAll({
      include: {
        model: Actor,
        through: { attributes: [] }
      }
    });
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// POST /peliculas
app.post('/peliculas', async (req, res) => {
  try {
    const { titulo, anio, actoresIds } = req.body;

    const nuevaPelicula = await Pelicula.create({ titulo, anio });

    if (actoresIds && actoresIds.length > 0) {
      const actores = await Actor.findAll({
        where: { id: actoresIds }
      });
      await nuevaPelicula.addActors(actores);
    }

    const peliculaConActores = await Pelicula.findByPk(nuevaPelicula.id, {
      include: {
        model: Actor,
        through: { attributes: [] }
      }
    });

    res.status(201).json(peliculaConActores);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// GET /actores
app.get('/actores', async (req, res) => {
  try {
    const actores = await Actor.findAll({
      include: {
        model: Pelicula,
        through: { attributes: [] }
      }
    });
    res.json(actores);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// POST /actores
app.post('/actores', async (req, res) => {
  try {
    const { nombre, fecha_nacimiento } = req.body;

    const nuevoActor = await Actor.create({
      nombre,
      fecha_nacimiento
    });

    res.status(201).json(nuevoActor);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// POST /asignar-actor
app.post('/asignar-actor', async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { pelicula_id, actor_id } = req.body;

    await PeliculasActores.create(
      { pelicula_id, actor_id },
      { transaction }
    );

    await transaction.commit();

    res.status(201).json({
      mensaje: 'Actor asignado a película correctamente'
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ mensaje: error.message });
  }
});

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('Conexión a PostgreSQL con Sequelize exitosa');
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  } catch (error) {
    console.log('Error de conexión:', error.message);
  }
});