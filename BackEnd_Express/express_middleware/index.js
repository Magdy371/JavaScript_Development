const express = require('express');
const app = express();
const router = require('./userRouter');
const PORT = 3000;

//Application level middlewares
//Are the onces used on App lebel like on each request execluded restricted ones
app.use((req, res, next) => {
    console.log("request recieved at: " + new Date());
    next();
})

app.get('/', (req, res) => {
    res.send('<h1>Home page</h1>')
});

app.use('/user', router);
//starting the server 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})