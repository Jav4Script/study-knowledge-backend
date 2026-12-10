const mongoose = require('mongoose')

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost/knowledge_stats'

mongoose.connect(mongoUri)
    .catch(e => {
        const msg = 'ERRO! Não foi possível conectar com o MongoDB!'
        console.log('\x1b[41m%s\x1b[37m', msg, '\x1b[0m')
    })
