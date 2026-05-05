const app = require(express)();
const cars = require('./cars.json');

app.get('/cars', (req, res) => {
    res.json(cars);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}); 
