const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ BOT LISTO');
});

client.on('message', message => {

    console.log('Mensaje:', message.body);

    if (message.body.toLowerCase() === 'hola') {
        message.reply('Hola 👋 soy tu bot');
    }

});

client.initialize();
