// TODO: połącz z amqp://localhost
// TODO: zadeklaruj durable kolejkę 'task_queue'
// TODO: ustaw prefetch(1)
// TODO: konsumuj z ack po zakończeniu pracy
// TODO: czas pracy = liczba kropek * 1000 ms

const amqp = require('amqplib');
async function work() {
    const conn = await amqp.connect('amqp://localhost');
    const channel = await conn.createChannel();

    const queue = 'task_queue';
    await channel.assertQueue(queue, { durable: true }); // durable: true = kolejka jest trwała (przeżyje restart RabbitMQ)

    channel.prefetch(1); // wysyłaj do tego workera tylko jedną wiadomość na raz — dopiero po ack podaj kolejną.
    console.log("[x] Oczekiwanie na wiadomości w %s. Aby zakończyć naciśnij CTRL + C", queue);

    channel.consume(queue, msg => {
        const content = msg.content.toString();
        console.log("[.] Otrzymano: '%s'", content);

        // symulacja przetwarzania (1s na kropkę)
        const secs = content.split('.').length - 1;
        setTimeout(() => {
            console.log("[v] Skończono: '%s'", content);
            channel.ack(msg); // potwierdzenie przetworzenia
        }, secs * 1000); // czeka odpowiednią liczbę sekund.
    }, { noAck: false });
}
work().catch(console.error);