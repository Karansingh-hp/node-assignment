const express = require('express');
const app = express();
const PORT = 3000;


app.get('/products/:category', (req, res) => {
  const category = req.params.category; 
  const color = req.query.color || 'black'; 
  const sort = req.query.sort || 'price';    

  res.send(
    `Category: ${category} | Color: ${color} | Sort by: ${sort}`
  );
});


app.get('/orders{/:id}', (req, res) => {
  if (req.params.id) {
    res.send(`Order #${req.params.id} ki details`);
  } else {
    res.send('Saare orders ki list');
  }
});

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});
