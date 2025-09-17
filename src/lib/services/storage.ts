import { DigitalTouristID, PanicAlert, TouristLocation, IncidentRecord, ChatMessage } from '@/types';

interface StorageService {
  // Digital ID operations
  saveDigitalId(digitalId: DigitalTouristID): Promise<void>;
  getDigitalId(): Promise<DigitalTouristID | null>;
  removeDigitalId(): Promise<void>;

  // Alert operations
  saveAlert(alert: PanicAlert): Promise<void>;
  getAlerts(): Promise<PanicAlert[]>;
  updateAlert(alertId: string, updates: Partial<PanicAlert>): Promise<void>;
  removeAlert(alertId: string): Promise<void>;

  // Location operations
  saveLocation(location: TouristLocation): Promise<void>;
  getLocations(): Promise<TouristLocation[]>;
  getLocationHistory(touristId: string, limit?: number): Promise<TouristLocation[]>;
  removeOldLocations(olderThanDays: number): Promise<void>;

  // Incident operations
  saveIncident(incident: IncidentRecord): Promise<void>;
  getIncidents(): Promise<IncidentRecord[]>;
  updateIncident(incidentId: string, updates: Partial<IncidentRecord>): Promise<void>;

  // Chat history
  saveChatMessage(message: ChatMessage): Promise<void>;
  getChatHistory(limit?: number): Promise<ChatMessage[]>;
  clearChatHistory(): Promise<void>;

  // General operations
  clear(): Promise<void>;
  getStorageSize(): Promise<number>;
}

/**
 * LocalStorage-based implementation for basic data persistence
 */
class LocalStorageService implements StorageService {
  private readonly PREFIX = 'smart_tourist_';

  private getKey(key: string): string {
    return `${this.PREFIX}${key}`;
  }

  private async setItem<T>(key: string, value: T): Promise<void> {
    try {
      localStorage.setItem(this.getKey(key), JSON.stringify(value));
    } catch (error) {
      throw new Error(`Failed to save to localStorage: ${error}`);
    }
  }

  private async getItem<T>(key: string): Promise<T | null> {
    try {
      const item = localStorage.getItem(this.getKey(key));
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Failed to read from localStorage: ${error}`);
      return null;
    }
  }

  private async removeItem(key: string): Promise<void> {
    localStorage.removeItem(this.getKey(key));
  }

  // Digital ID operations
  async saveDigitalId(digitalId: DigitalTouristID): Promise<void> {
    await this.setItem('digital_id', digitalId);
  }

  async getDigitalId(): Promise<DigitalTouristID | null> {
    return await this.getItem<DigitalTouristID>('digital_id');
  }

  async removeDigitalId(): Promise<void> {
    await this.removeItem('digital_id');
  }

  // Alert operations
  async saveAlert(alert: PanicAlert): Promise<void> {
    const alerts = await this.getAlerts();
    const updatedAlerts = [alert, ...alerts.filter(a => a.id !== alert.id)];
    await this.setItem('alerts', updatedAlerts);
  }

  async getAlerts(): Promise<PanicAlert[]> {
    const alerts = await this.getItem<PanicAlert[]>('alerts');
    return alerts || [];
  }

  async updateAlert(alertId: string, updates: Partial<PanicAlert>): Promise<void> {
    const alerts = await this.getAlerts();
    const updatedAlerts = alerts.map(alert => 
      alert.id === alertId ? { ...alert, ...updates } : alert
    );
    await this.setItem('alerts', updatedAlerts);
  }

  async removeAlert(alertId: string): Promise<void> {
    const alerts = await this.getAlerts();
    const filteredAlerts = alerts.filter(alert => alert.id !== alertId);
    await this.setItem('alerts', filteredAlerts);
  }

  // Location operations
  async saveLocation(location: TouristLocation): Promise<void> {
    const locations = await this.getLocations();
    const updatedLocations = [location, ...locations.slice(0, 999)]; // Keep last 1000 locations
    await this.setItem('locations', updatedLocations);
  }

  async getLocations(): Promise<TouristLocation[]> {
    const locations = await this.getItem<TouristLocation[]>('locations');
    return locations || [];
  }

  async getLocationHistory(touristId: string, limit: number = 100): Promise<TouristLocation[]> {
    const locations = await this.getLocations();
    return locations
      .filter(loc => loc.touristId === touristId)
      .slice(0, limit);
  }

  async removeOldLocations(olderThanDays: number): Promise<void> {
    const locations = await this.getLocations();
    const cutoffDate = new Date(Date.now() - (olderThanDays * 24 * 60 * 60 * 1000));
    const filteredLocations = locations.filter(loc => 
      new Date(loc.timestamp) > cutoffDate
    );
    await this.setItem('locations', filteredLocations);
  }

  // Incident operations
  async saveIncident(incident: IncidentRecord): Promise<void> {
    const incidents = await this.getIncidents();
    const updatedIncidents = [incident, ...incidents.filter(i => i.id !== incident.id)];
    await this.setItem('incidents', updatedIncidents);
  }

  async getIncidents(): Promise<IncidentRecord[]> {
    const incidents = await this.getItem<IncidentRecord[]>('incidents');
    return incidents || [];
  }

  async updateIncident(incidentId: string, updates: Partial<IncidentRecord>): Promise<void> {
    const incidents = await this.getIncidents();
    const updatedIncidents = incidents.map(incident => 
      incident.id === incidentId ? { ...incident, ...updates } : incident
    );
    await this.setItem('incidents', updatedIncidents);
  }

  // Chat history
  async saveChatMessage(message: ChatMessage): Promise<void> {
    const history = await this.getChatHistory();
    const updatedHistory = [...history, message].slice(-100); // Keep last 100 messages
    await this.setItem('chat_history', updatedHistory);
  }

  async getChatHistory(limit: number = 50): Promise<ChatMessage[]> {
    const history = await this.getItem<ChatMessage[]>('chat_history');
    return (history || []).slice(-limit);
  }

  async clearChatHistory(): Promise<void> {
    await this.removeItem('chat_history');
  }

  // General operations
  async clear(): Promise<void> {
    const keys = Object.keys(localStorage).filter(key => key.startsWith(this.PREFIX));
    keys.forEach(key => localStorage.removeItem(key));
  }

  async getStorageSize(): Promise<number> {
    let totalSize = 0;
    const keys = Object.keys(localStorage).filter(key => key.startsWith(this.PREFIX));
    
    keys.forEach(key => {
      const value = localStorage.getItem(key);
      if (value) {
        totalSize += value.length;
      }
    });
    
    return totalSize;
  }
}

/**
 * IndexedDB-based implementation for better performance and larger storage
 */
class IndexedDBService implements StorageService {
  private readonly DB_NAME = 'SmartTouristDB';
  private readonly DB_VERSION = 1;
  private db: IDBDatabase | null = null;

  private readonly STORES = {
    digitalIds: 'digital_ids',
    alerts: 'alerts',
    locations: 'locations',
    incidents: 'incidents',
    chatHistory: 'chat_history'
  };

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create object stores
        if (!db.objectStoreNames.contains(this.STORES.digitalIds)) {
          db.createObjectStore(this.STORES.digitalIds, { keyPath: 'id' });
        }

        if (!db.objectStoreNames.contains(this.STORES.alerts)) {
          const alertStore = db.createObjectStore(this.STORES.alerts, { keyPath: 'id' });
          alertStore.createIndex('touristId', 'touristId', { unique: false });
          alertStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        if (!db.objectStoreNames.contains(this.STORES.locations)) {
          const locationStore = db.createObjectStore(this.STORES.locations, { keyPath: 'id', autoIncrement: true });
          locationStore.createIndex('touristId', 'touristId', { unique: false });
          locationStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        if (!db.objectStoreNames.contains(this.STORES.incidents)) {
          const incidentStore = db.createObjectStore(this.STORES.incidents, { keyPath: 'id' });
          incidentStore.createIndex('touristId', 'touristId', { unique: false });
          incidentStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        if (!db.objectStoreNames.contains(this.STORES.chatHistory)) {
          const chatStore = db.createObjectStore(this.STORES.chatHistory, { keyPath: 'id' });
          chatStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };
    });
  }

  private async ensureDB(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.init();
    }
    if (!this.db) {
      throw new Error('Failed to initialize IndexedDB');
    }
    return this.db;
  }

  private async transaction<T>(
    storeNames: string | string[],
    mode: IDBTransactionMode,
    operation: (stores: IDBObjectStore | IDBObjectStore[]) => Promise<T> | T
  ): Promise<T> {
    const db = await this.ensureDB();
    const tx = db.transaction(storeNames, mode);
    
    const stores = Array.isArray(storeNames) 
      ? storeNames.map(name => tx.objectStore(name))
      : tx.objectStore(storeNames);

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);

      let result: T;
      try {
        result = operation(stores) as T;
      } catch (error) {
        reject(error);
      }
    });
  }

  // Digital ID operations
  async saveDigitalId(digitalId: DigitalTouristID): Promise<void> {
    await this.transaction(this.STORES.digitalIds, 'readwrite', (store) => {
      (store as IDBObjectStore).put(digitalId);
    });
  }

  async getDigitalId(): Promise<DigitalTouristID | null> {
    return await this.transaction(this.STORES.digitalIds, 'readonly', (store) => {
      return new Promise<DigitalTouristID | null>((resolve) => {
        const request = (store as IDBObjectStore).getAll();
        request.onsuccess = () => {
          const results = request.result;
          resolve(results.length > 0 ? results[0] : null);
        };
      });
    });
  }

  async removeDigitalId(): Promise<void> {
    await this.transaction(this.STORES.digitalIds, 'readwrite', (store) => {
      (store as IDBObjectStore).clear();
    });
  }

  // Alert operations
  async saveAlert(alert: PanicAlert): Promise<void> {
    await this.transaction(this.STORES.alerts, 'readwrite', (store) => {
      (store as IDBObjectStore).put(alert);
    });
  }

  async getAlerts(): Promise<PanicAlert[]> {
    return await this.transaction(this.STORES.alerts, 'readonly', (store) => {
      return new Promise<PanicAlert[]>((resolve) => {
        const request = (store as IDBObjectStore).getAll();
        request.onsuccess = () => resolve(request.result);
      });
    });
  }

  async updateAlert(alertId: string, updates: Partial<PanicAlert>): Promise<void> {
    await this.transaction(this.STORES.alerts, 'readwrite', (store) => {
      return new Promise<void>((resolve, reject) => {
        const getRequest = (store as IDBObjectStore).get(alertId);
        getRequest.onsuccess = () => {
          const alert = getRequest.result;
          if (alert) {
            const updatedAlert = { ...alert, ...updates };
            const putRequest = (store as IDBObjectStore).put(updatedAlert);
            putRequest.onsuccess = () => resolve();
            putRequest.onerror = () => reject(putRequest.error);
          } else {
            reject(new Error('Alert not found'));
          }
        };
        getRequest.onerror = () => reject(getRequest.error);
      });
    });
  }

  async removeAlert(alertId: string): Promise<void> {
    await this.transaction(this.STORES.alerts, 'readwrite', (store) => {
      (store as IDBObjectStore).delete(alertId);
    });
  }

  // Location operations
  async saveLocation(location: TouristLocation): Promise<void> {
    await this.transaction(this.STORES.locations, 'readwrite', (store) => {
      (store as IDBObjectStore).add({ ...location, id: Date.now() });
    });
  }

  async getLocations(): Promise<TouristLocation[]> {
    return await this.transaction(this.STORES.locations, 'readonly', (store) => {
      return new Promise<TouristLocation[]>((resolve) => {
        const request = (store as IDBObjectStore).getAll();
        request.onsuccess = () => resolve(request.result);
      });
    });
  }

  async getLocationHistory(touristId: string, limit: number = 100): Promise<TouristLocation[]> {
    return await this.transaction(this.STORES.locations, 'readonly', (store) => {
      return new Promise<TouristLocation[]>((resolve) => {
        const index = (store as IDBObjectStore).index('touristId');
        const request = index.getAll(touristId, limit);
        request.onsuccess = () => resolve(request.result);
      });
    });
  }

  async removeOldLocations(olderThanDays: number): Promise<void> {
    const cutoffDate = new Date(Date.now() - (olderThanDays * 24 * 60 * 60 * 1000));
    
    await this.transaction(this.STORES.locations, 'readwrite', (store) => {
      return new Promise<void>((resolve) => {
        const index = (store as IDBObjectStore).index('timestamp');
        const range = IDBKeyRange.upperBound(cutoffDate);
        const request = index.openCursor(range);
        
        request.onsuccess = (event) => {
          const cursor = (event.target as IDBRequest).result;
          if (cursor) {
            cursor.delete();
            cursor.continue();
          } else {
            resolve();
          }
        };
      });
    });
  }

  // Incident operations
  async saveIncident(incident: IncidentRecord): Promise<void> {
    await this.transaction(this.STORES.incidents, 'readwrite', (store) => {
      (store as IDBObjectStore).put(incident);
    });
  }

  async getIncidents(): Promise<IncidentRecord[]> {
    return await this.transaction(this.STORES.incidents, 'readonly', (store) => {
      return new Promise<IncidentRecord[]>((resolve) => {
        const request = (store as IDBObjectStore).getAll();
        request.onsuccess = () => resolve(request.result);
      });
    });
  }

  async updateIncident(incidentId: string, updates: Partial<IncidentRecord>): Promise<void> {
    await this.transaction(this.STORES.incidents, 'readwrite', (store) => {
      return new Promise<void>((resolve, reject) => {
        const getRequest = (store as IDBObjectStore).get(incidentId);
        getRequest.onsuccess = () => {
          const incident = getRequest.result;
          if (incident) {
            const updatedIncident = { ...incident, ...updates };
            const putRequest = (store as IDBObjectStore).put(updatedIncident);
            putRequest.onsuccess = () => resolve();
            putRequest.onerror = () => reject(putRequest.error);
          } else {
            reject(new Error('Incident not found'));
          }
        };
        getRequest.onerror = () => reject(getRequest.error);
      });
    });
  }

  // Chat history
  async saveChatMessage(message: ChatMessage): Promise<void> {
    await this.transaction(this.STORES.chatHistory, 'readwrite', (store) => {
      (store as IDBObjectStore).put(message);
    });
  }

  async getChatHistory(limit: number = 50): Promise<ChatMessage[]> {
    return await this.transaction(this.STORES.chatHistory, 'readonly', (store) => {
      return new Promise<ChatMessage[]>((resolve) => {
        const index = (store as IDBObjectStore).index('timestamp');
        const request = index.getAll(undefined, limit);
        request.onsuccess = () => resolve(request.result.reverse());
      });
    });
  }

  async clearChatHistory(): Promise<void> {
    await this.transaction(this.STORES.chatHistory, 'readwrite', (store) => {
      (store as IDBObjectStore).clear();
    });
  }

  // General operations
  async clear(): Promise<void> {
    const db = await this.ensureDB();
    const storeNames = Array.from(db.objectStoreNames);
    
    await this.transaction(storeNames, 'readwrite', (stores) => {
      (stores as IDBObjectStore[]).forEach(store => store.clear());
    });
  }

  async getStorageSize(): Promise<number> {
    // IndexedDB doesn't provide direct size calculation
    // This is an approximation based on the number of records
    const db = await this.ensureDB();
    let totalRecords = 0;
    
    const storeNames = Array.from(db.objectStoreNames);
    
    for (const storeName of storeNames) {
      const count = await this.transaction(storeName, 'readonly', (store) => {
        return new Promise<number>((resolve) => {
          const request = (store as IDBObjectStore).count();
          request.onsuccess = () => resolve(request.result);
        });
      });
      totalRecords += count;
    }
    
    // Rough estimate: 1KB per record on average
    return totalRecords * 1024;
  }
}

/**
 * Storage service factory
 */
class StorageServiceFactory {
  private static instance: StorageService | null = null;

  static async getInstance(): Promise<StorageService> {
    if (!StorageServiceFactory.instance) {
      // Try IndexedDB first, fallback to localStorage
      if ('indexedDB' in window) {
        try {
          const indexedDBService = new IndexedDBService();
          await indexedDBService.init();
          StorageServiceFactory.instance = indexedDBService;
          console.log('Using IndexedDB for storage');
        } catch (error) {
          console.warn('IndexedDB failed, falling back to localStorage:', error);
          StorageServiceFactory.instance = new LocalStorageService();
        }
      } else {
        StorageServiceFactory.instance = new LocalStorageService();
        console.log('Using localStorage for storage');
      }
    }
    
    return StorageServiceFactory.instance;
  }

  static async reset(): Promise<void> {
    if (StorageServiceFactory.instance) {
      await StorageServiceFactory.instance.clear();
      StorageServiceFactory.instance = null;
    }
  }
}

// Export the factory
export { StorageServiceFactory, type StorageService };