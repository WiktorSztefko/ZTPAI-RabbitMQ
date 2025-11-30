# Konfiguracja systemu kolejkowania

## Zadania
Zadanie 1
- Uruchom RabbitMQ w Dockerze
- Wejdź do panelu i utwórz durable 'task_queue'
- Uzupełnij sender.js i wyślij kilka wiadomości

Zadanie 2
- Uzupełnij worker.js z ack i prefetch(1)
- Odpal dwóch workerów i pokaż rozkład zadań

## Uruchomienie
- `docker-compose up`
- w osobnym terminalu: `node worker.js`
- w osobnym terminalu: `node sender.js`
- panel rabbitMQ dostępny pod adresem: `http://localhost:15672`

## Opis
Projekt demonstruje system kolejki RabbitMQ w Node.js
- `sender.js` - wysyła wiadomości do trwałej kolejki
- `worker.js` - pobiera wiadomości z kolejki, przetwarza je symulując czas pracy zależny od liczby kropek w wiadomości i potwierdza po zakończeniu

## Funkcjonalności
- wiadomości przetrwają restart brokera
- worker przetwarza tylko jedną wiadomość naraz
- równoległe przetwarzanie, wiele workerów dzieli zadania
- symulacja czasu pracy, każda kropka w wiadomości to 1s pracy