const express = require('express');
const app = express();
const indexRouter = require('./routes/index');
const { db } = require('./db/connect');
require('dotenv').config();

const PORT = process.env.PORT || 8000;

app.use(express.json());

const init = async () => {
  try {
    await db.read();
    db.data ||= { users: [] };
    await db.write();

    
    app.use('/api', indexRouter);


    app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
  } catch (err) {
    console.error('Error initializing DB or starting server:', err);
  }
};

init();
