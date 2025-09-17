export interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: Record<string, unknown>;
  requireInteraction?: boolean;
  silent?: boolean;
  vibrate?: number[];
}

export interface PushNotificationPayload {
  type: 'panic_alert' | 'safety_warning' | 'zone_alert' | 'chat_message' | 'system_update';
  title: string;
  body: string;
  data?: Record<string, unknown>;
}

export class NotificationService {
  private static instance: NotificationService;
  private permission: NotificationPermission = 'default';
  private registrationPromise: Promise<ServiceWorkerRegistration> | null = null;

  private constructor() {
    this.updatePermissionStatus();
  }

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Check if notifications are supported
   */
  static isSupported(): boolean {
    return 'Notification' in window;
  }

  /**
   * Check if service worker is supported for push notifications
   */
  static isPushSupported(): boolean {
    return 'serviceWorker' in navigator && 'PushManager' in window;
  }

  /**
   * Request notification permission
   */
  async requestPermission(): Promise<NotificationPermission> {
    if (!NotificationService.isSupported()) {
      throw new Error('Notifications not supported');
    }

    if (this.permission === 'granted') {
      return this.permission;
    }

    try {
      this.permission = await Notification.requestPermission();
      this.updatePermissionStatus();
      return this.permission;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      throw error;
    }
  }

  /**
   * Show a basic notification
   */
  async showNotification(options: NotificationOptions): Promise<Notification | null> {
    await this.ensurePermission();

    try {
      // Use service worker notification if available, otherwise basic notification
      if (this.registrationPromise) {
        const registration = await this.registrationPromise;
        await registration.showNotification(options.title, {
          body: options.body,
          icon: options.icon || '/icon-192x192.png',
          badge: options.badge || '/icon-72x72.png',
          tag: options.tag,
          data: options.data,
          requireInteraction: options.requireInteraction || false,
          silent: options.silent || false
        });
        return null; // Service worker notifications don't return a Notification object
      } else {
        const notification = new Notification(options.title, {
          body: options.body,
          icon: options.icon || '/icon-192x192.png',
          tag: options.tag,
          data: options.data,
          requireInteraction: options.requireInteraction || false,
          silent: options.silent || false
        });

        // Auto-close after 5 seconds unless requireInteraction is true
        if (!options.requireInteraction) {
          setTimeout(() => notification.close(), 5000);
        }

        return notification;
      }
    } catch (error) {
      console.error('Error showing notification:', error);
      throw error;
    }
  }

  /**
   * Show emergency alert notification
   */
  async showEmergencyAlert(alertData: {
    touristId: string;
    location: string;
    type: 'panic' | 'zone_violation';
    timestamp: Date;
  }): Promise<void> {
    const options: NotificationOptions = {
      title: '🚨 EMERGENCY ALERT',
      body: `Tourist ${alertData.touristId} needs help at ${alertData.location}`,
      icon: '/emergency-icon.png',
      tag: `emergency_${alertData.touristId}`,
      requireInteraction: true,
      vibrate: [200, 100, 200, 100, 200, 100, 400],
      data: {
        type: 'emergency',
        alertData
      }
    };

    await this.showNotification(options);

    // Also trigger browser alert for critical emergencies
    if (alertData.type === 'panic') {
      this.showBrowserAlert(`EMERGENCY: Tourist ${alertData.touristId} triggered panic button at ${alertData.location}`);
    }
  }

  /**
   * Show safety warning notification
   */
  async showSafetyWarning(message: string, severity: 'low' | 'medium' | 'high' = 'medium'): Promise<void> {
    const options: NotificationOptions = {
      title: severity === 'high' ? '⚠️ URGENT SAFETY WARNING' : '⚠️ Safety Warning',
      body: message,
      icon: '/warning-icon.png',
      tag: 'safety_warning',
      requireInteraction: severity === 'high',
      vibrate: severity === 'high' ? [300, 100, 300] : [200],
      data: {
        type: 'safety_warning',
        severity
      }
    };

    await this.showNotification(options);
  }

  /**
   * Show zone alert notification
   */
  async showZoneAlert(zoneName: string, zoneType: 'restricted' | 'alert', action: 'entered' | 'exited'): Promise<void> {
    const isWarning = zoneType === 'restricted' || (zoneType === 'alert' && action === 'entered');
    
    const options: NotificationOptions = {
      title: isWarning ? '⚠️ Zone Alert' : '✅ Zone Update',
      body: `You have ${action} ${zoneName} (${zoneType} zone)`,
      icon: isWarning ? '/warning-icon.png' : '/info-icon.png',
      tag: 'zone_alert',
      requireInteraction: isWarning,
      vibrate: isWarning ? [200, 100, 200] : [100],
      data: {
        type: 'zone_alert',
        zoneName,
        zoneType,
        action
      }
    };

    await this.showNotification(options);
  }

  /**
   * Show chat message notification
   */
  async showChatNotification(message: string, sender: 'assistant' | 'system' = 'assistant'): Promise<void> {
    const options: NotificationOptions = {
      title: sender === 'assistant' ? '💬 Assistant Message' : '📢 System Message',
      body: message.length > 100 ? message.substring(0, 100) + '...' : message,
      icon: '/chat-icon.png',
      tag: 'chat_message',
      requireInteraction: false,
      silent: true,
      data: {
        type: 'chat_message',
        sender
      }
    };

    await this.showNotification(options);
  }

  /**
   * Show system update notification
   */
  async showSystemNotification(title: string, message: string, priority: 'low' | 'normal' | 'high' = 'normal'): Promise<void> {
    const options: NotificationOptions = {
      title: `📱 ${title}`,
      body: message,
      icon: '/system-icon.png',
      tag: 'system_update',
      requireInteraction: priority === 'high',
      silent: priority === 'low',
      data: {
        type: 'system_update',
        priority
      }
    };

    await this.showNotification(options);
  }

  /**
   * Initialize service worker for push notifications
   */
  async initializeServiceWorker(): Promise<ServiceWorkerRegistration> {
    if (!NotificationService.isPushSupported()) {
      throw new Error('Push notifications not supported');
    }

    if (this.registrationPromise) {
      return this.registrationPromise;
    }

    this.registrationPromise = navigator.serviceWorker.register('/sw.js', {
      scope: '/'
    });

    try {
      const registration = await this.registrationPromise;
      console.log('Service Worker registered successfully:', registration);
      
      // Handle service worker messages
      navigator.serviceWorker.addEventListener('message', this.handleServiceWorkerMessage.bind(this));
      
      return registration;
    } catch (error) {
      console.error('Service Worker registration failed:', error);
      this.registrationPromise = null;
      throw error;
    }
  }

  /**
   * Schedule a delayed notification
   */
  async scheduleNotification(options: NotificationOptions, delayMs: number): Promise<number> {
    const timeoutId = window.setTimeout(async () => {
      await this.showNotification(options);
    }, delayMs);

    return timeoutId;
  }

  /**
   * Cancel a scheduled notification
   */
  cancelScheduledNotification(timeoutId: number): void {
    clearTimeout(timeoutId);
  }

  /**
   * Get current permission status
   */
  getPermissionStatus(): NotificationPermission {
    return this.permission;
  }

  /**
   * Check if notifications are enabled
   */
  isEnabled(): boolean {
    return this.permission === 'granted';
  }

  /**
   * Clear all notifications with a specific tag
   */
  async clearNotifications(tag?: string): Promise<void> {
    if (!this.registrationPromise) return;

    try {
      const registration = await this.registrationPromise;
      const notifications = await registration.getNotifications({ tag });
      notifications.forEach(notification => notification.close());
    } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  }

  /**
   * Test notification functionality
   */
  async testNotification(): Promise<void> {
    await this.showNotification({
      title: '🧪 Test Notification',
      body: 'Smart Tourist Platform notifications are working correctly!',
      tag: 'test',
      requireInteraction: false
    });
  }

  /**
   * Show fallback browser alert for critical situations
   */
  private showBrowserAlert(message: string): void {
    // Use browser's built-in alert for critical situations when notifications might not be enough
    if (document.visibilityState === 'visible') {
      alert(message);
    }
  }

  /**
   * Ensure notification permission is granted
   */
  private async ensurePermission(): Promise<void> {
    if (this.permission !== 'granted') {
      await this.requestPermission();
    }

    if (this.permission !== 'granted') {
      throw new Error('Notification permission denied');
    }
  }

  /**
   * Update permission status
   */
  private updatePermissionStatus(): void {
    if (NotificationService.isSupported()) {
      this.permission = Notification.permission;
    }
  }

  /**
   * Handle messages from service worker
   */
  private handleServiceWorkerMessage(event: MessageEvent): void {
    const { type, data } = event.data;
    
    switch (type) {
      case 'notification_clicked':
        this.handleNotificationClick(data);
        break;
      case 'notification_closed':
        this.handleNotificationClose(data);
        break;
      default:
        console.log('Unknown service worker message:', event.data);
    }
  }

  /**
   * Handle notification click events
   */
  private handleNotificationClick(data: Record<string, unknown>): void {
    console.log('Notification clicked:', data);
    
    // Handle different notification types
    switch (data.type) {
      case 'emergency':
        // Focus window and navigate to emergency dashboard
        window.focus();
        // You could dispatch a Redux action or navigate to emergency page
        break;
      case 'chat_message':
        // Open chat interface
        window.focus();
        break;
      case 'zone_alert':
        // Show zone information
        window.focus();
        break;
    }
  }

  /**
   * Handle notification close events
   */
  private handleNotificationClose(data: Record<string, unknown>): void {
    console.log('Notification closed:', data);
  }

  /**
   * Create service worker file content (to be saved as public/sw.js)
   */
  static getServiceWorkerContent(): string {
    return `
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
    `.trim();
  }
}

// Export singleton instance
export const notificationService = NotificationService.getInstance();