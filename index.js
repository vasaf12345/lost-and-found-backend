const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const swaggerDocs = require('./swagger');

const app = express();
app.use(cors());
app.use(express.json());

routes.stack.forEach(r => console.log(`Route: ${r.route?.path}`));

app.use('/', routes);

swaggerDocs(app);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
