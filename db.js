const mongoose = require('mongoose')
mongoose.connect("mongodb+srv://sdev255:password255@songdb.tcljcew.mongodb.net/",{useNewUrlParser: true})

module.exports = mongoose