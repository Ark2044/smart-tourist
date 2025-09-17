self.addEventListener('notificationclick', function(event) {
  console.log('Notification clicked:', event.notification);
  
  event.notification.close();
  
  // Send message to main thread
  event.waitUntil(
    clients.matchAll().then(function(clientList) {
      clientList.forEach(function(client) {
        client.postMessage({
          type: 'notification_clicked',
          data: event.notification.data
        });
      });
    })
  );
  
  // Focus or open the app window
  event.waitUntil(
    clients.matchAll({type: 'window'}).then(function(clientList) {
      for (var i = 0; i < clientList.length; i++) {
        var client = clientList[i];
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});

self.addEventListener('notificationclose', function(event) {
  console.log('Notification closed:', event.notification);
  
  // Send message to main thread
  clients.matchAll().then(function(clientList) {
    clientList.forEach(function(client) {
      client.postMessage({
        type: 'notification_closed',
        data: event.notification.data
      });
    });
  });
});