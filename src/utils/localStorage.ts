/**
 * Utility functions for localStorage operations
 */

export const STORAGE_KEYS = {
  SURVEYS: 'surveys',
  THEMES: 'themes',
  SURVEY_RESPONSES: 'survey_responses',
} as const;

/**
 * Generic localStorage utility functions
 */
export class LocalStorageService {
  /**
   * Save data to localStorage
   */
  static save<T>(key: string, data: T): void {
    try {
      const serializedData = JSON.stringify(data);
      localStorage.setItem(key, serializedData);
    } catch (error) {
      console.error(`Error saving to localStorage (${key}):`, error);
      throw new Error(`Failed to save data to localStorage: ${error}`);
    }
  }

  /**
   * Load data from localStorage
   */
  static load<T>(key: string): T | null {
    try {
      const serializedData = localStorage.getItem(key);
      if (serializedData === null) {
        return null;
      }
      return JSON.parse(serializedData) as T;
    } catch (error) {
      console.error(`Error loading from localStorage (${key}):`, error);
      return null;
    }
  }

  /**
   * Remove data from localStorage
   */
  static remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error);
    }
  }

  /**
   * Clear all data from localStorage
   */
  static clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable(): boolean {
    try {
      const testKey = '__localStorage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get storage usage information
   */
  static getStorageInfo(): { used: number; available: number } {
    let used = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length + key.length;
      }
    }
    
    // Rough estimate of available space (5MB typical limit)
    const available = 5 * 1024 * 1024 - used;
    
    return { used, available };
  }
}

/**
 * Generate unique ID for surveys
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Validate data before storing
 */
export function validateData<T>(data: T, schema?: (data: T) => boolean): boolean {
  if (!data) return false;
  if (schema) return schema(data);
  return true;
}