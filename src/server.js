require('dotenv').config();
const express = require('express');
const app = express();
const port  = process.env.SERVER_PORT||3001;
app.use(express.json());

const healthRoutes = require('./routes/healthRoute');
app.use('/api/health', healthRoutes);

const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);
app.use('/api/users/:mobileNumber', userRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});