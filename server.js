const app = require('./app');
const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
  console.log("cicd");
  
  console.log(`Server running on http://localhost:${PORT}`);
});