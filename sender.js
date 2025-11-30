// TODO: połącz z amqp://localhost
// TODO: zadeklaruj durable kolejkę 'task_queue'
// TODO: wyślij wiadomość z process.argv lub 'Hello World!'
// TODO: ustaw persistent: true i zamknij połączenie

const amqp = require('amqplib');
async function send() {

    // 1. Połączenie
    const conn = await amqp.connect('amqp://localhost');
    const channel = await conn.createChannel();

    const queue = 'task_queue';
    await channel.assertQueue(queue, { durable: true }); // // durable: true = kolejka jest trwała (przeżyje restart RabbitMQ)
    
    const msg = process.argv.slice(2).join(' ') || 'Hello World!'; // weź tablicę od indeksu 2 do końca.
    // argv[0] - ścieżka do Node.js
    // argv[1] - nazwa skryptu

    // 2. Wysłanie wiadomości
    channel.sendToQueue(queue, Buffer.from(msg), { persistent: true }); // wysłanie wiadomości do kolejki.
    // persistent: true - RabbitMQ zapisze wiadomość na dysku, żeby nie zginęła przy restarcie brokera.

    console.log("[x] Wysłano: '%s'", msg);
    setTimeout(() => {
        channel.close();
        conn.close();
    }, 500); // Po 500 ms zamykamy kanał i połączenie.
}
send().catch(console.error);