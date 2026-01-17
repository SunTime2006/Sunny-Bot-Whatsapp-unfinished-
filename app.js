const { createBot, createProvider, createFlow, addKeyword } = require('@bot-whatsapp/bot')
const BaileysProvider = require('@bot-whatsapp/provider/baileys')
const MockAdapter = require('@bot-whatsapp/database/mock')
const QRCode = require('qrcode')
const fs = require('fs-extra')
const path = require('path')

/* ===== FLOWS ===== */
const flowPrincipal = addKeyword(['hola'])
    .addAnswer('🙌 Hola bienvenido a este *Chatbot*')

/* ===== MAIN ===== */
const main = async () => {
    const adapterDB = new MockAdapter()
    const adapterFlow = createFlow([flowPrincipal])
    const adapterProvider = createProvider(BaileysProvider)

    adapterProvider.on('qr', async (qr) => {
        const qrPath = path.join(__dirname, 'bot_qr.png')
        await QRCode.toFile(qrPath, qr)
        console.log('🟢 QR generado en:', qrPath)
    })

    adapterProvider.on('ready', () => {
        console.log('✅ Bot conectado correctamente (sesión activa)')
    })

    createBot({
        flow: adapterFlow,
        provider: adapterProvider,
        database: adapterDB,
    })
}

main()
