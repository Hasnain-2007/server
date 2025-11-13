const express = require('express');
const mongoose = require("mongoose");
require("dotenv").config()
const app = express();
const port =3000






app.listen(port, () => console.log(`Server running on port ${port} `));
mongoose.connect(process.env.MONGOS_URI)
.then(() => console.log("mongodb connected ..."))
.catch((err) => console.log(err))

