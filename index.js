const express = require('express');
const userRouter = require('./routes/user');
const studentRouter = require('./routes/student');
const authenticateToken = require('./middleware/auth');
const app = express();

app.use(express.json());

app.use('/api/user', userRouter);
app.use('/api/student', authenticateToken, studentRouter);

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
