const mqtt = require('mqtt');

   // Konfigurasi broker
   const brokerUrl = 'mqtt://broker.hivemq.com'; 
   const clientId = `iot-simulator-${Math.random().toString(16).slice(3)}`;
   const topic = 'agro/sensors/humidity';

   const client = mqtt.connect(brokerUrl, { clientId });

   client.on('connect', () => {
     console.log('Simulator connected to MQTT broker');

     // Kirim data dummy setiap 5 detik
     setInterval(() => {
       const data = {
         sensorId: 'SENSOR_001',
         humidity: Math.floor(Math.random() * (80 - 20) + 20), // Kelembapan acak 20-80%
         temperature: Math.floor(Math.random() * (35 - 15) + 15), // Suhu acak 15-35°C
         timestamp: new Date().toISOString(),
       };
       client.publish(topic, JSON.stringify(data), { qos: 1 }, (err) => {
         if (!err) {
           console.log(`Published to ${topic}:`, data);
         } else {
           console.error('Publish error:', err);
         }
       });
     }, 5000); // Kirim setiap 5 detik
   });

   client.on('error', (err) => {
     console.error('Simulator error:', err);
   });