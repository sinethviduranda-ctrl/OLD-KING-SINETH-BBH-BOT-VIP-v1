const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', (qr) => {
    console.log('QR එක ආවා, Pair Code පාවිච්චි කරන්න');
    qrcode.generate(qr, {small: true});
});

client.on('ready', () => {
    console.log('OLD KING SINETH MD BOT වැඩ!');
});

client.on('message', async msg => {
    let text = msg.body.trim();
    if(text === '.menu'){
        msg.reply(`*OLD KING SINETH MD BOT*\n\n.menu - මෙනු එක\n.ping - බොට් වැඩද බලන්න\n.song <නම> - සිංදුව\n.video <link> - වීඩියෝ\n.tt <link> - TikTok`);
    }
    else if(text === '.ping'){
        msg.reply('Pong! OLD KING වැඩ බන් 👑');
    }
    else if(text.startsWith('.song ')){
        let s = text.replace('.song ','');
        msg.reply(`🎵 ${s} හොයනවා...\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(s)}`);
    }
});

client.initialize();
