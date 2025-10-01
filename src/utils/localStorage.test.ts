import { describe, it, expect, beforeEach, vi } from 'vitest';
import { LocalStorageService, generateId, validateData, STORAGE_KEYS } from './localStorage';

describe('LocalStorageService', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  describe('save and load', () => {
    it('should save and load data correctly', () => {
      const testData = { id: '1', name: 'Test Survey' };
      const key = 'test-key';

      // Mock localStorage.setItem and getItem
      const mockSetItem = vi.fn();
      const mockGetItem = vi.fn().mockReturnValue(JSON.stringify(testData));
      
      Object.defineProperty(window, 'localStorage', {
        value: {
          setItem: mockSetItem,
          getItem: mockGetItem,
        },
        writable: true,
      });

      // Save data
      LocalStorageService.save(key, testData);
      expect(mockSetItem).toHaveBeenCalledWith(key, JSON.stringify(testData));

      // Load data
      const loadedData = LocalStorageService.load(key);
      expect(mockGetItem).toHaveBeenCalledWith(key);
      expect(loadedData).toEqual(testData);
    });

    it('should return null when loading non-existent data', () => {
      const mockGetItem = vi.fn().mockReturnValue(null);
      
      Object.defineProperty(window, 'localStorage', {
        value: {
          getItem: mockGetItem,
        },
        writable: true,
      });

      const result = LocalStorageService.load('non-existent-key');
      expect(result).toBeNull();
    });
  });

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      
      expect(id1).toBeTruthy();
      expect(id2).toBeTruthy();
      expect(id1).not.toBe(id2);
      expect(typeof id1).toBe('string');
      expect(typeof id2).toBe('string');
    });
  });

  describe('validateData', () => {
    it('should validate data correctly', () => {
      expect(validateData(null)).toBe(false);
      expect(validateData(undefined)).toBe(false);
      expect(validateData('')).toBe(false);
      expect(validateData('valid data')).toBe(true);
      expect(validateData({ id: '1' })).toBe(true);
    });

    it('should use custom schema validation', () => {
      const schema = (data: any) => !!(data && data.id && data.name);
      
      expect(validateData({ id: '1', name: 'Test' }, schema)).toBe(true);
      expect(validateData({ id: '1' }, schema)).toBe(false);
      expect(validateData({ name: 'Test' }, schema)).toBe(false);
    });
  });

  describe('STORAGE_KEYS', () => {
    it('should have correct storage keys', () => {
      expect(STORAGE_KEYS.SURVEYS).toBe('surveys');
      expect(STORAGE_KEYS.THEMES).toBe('themes');
      expect(STORAGE_KEYS.SURVEY_RESPONSES).toBe('survey_responses');
    });
  });
});