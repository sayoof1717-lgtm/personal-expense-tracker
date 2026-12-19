require('dotenv').config();

const express = require('express');
const connectDB = require('./db/mongoose');
const userRouter = require('./routers/user');
const expenseRouter = require('./routers/expense');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(userRouter);
app.use(expenseRouter);

app.get('/', (req, res) => {
  res.send({ message: 'Personal Expense Tracker API is running' });
});

app.use((req, res) => {
  res.status(404).send({ error: 'Route not found' });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start application:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
