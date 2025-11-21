import expect from 'expect';
import { generateTableNameFromUrl, resolveTableNameForSource, sanitizeTableName } from '../db.js';

describe('db.js', () => {
  describe('generateTableNameFromUrl', () => {
    test('should extract filename and remove .csv extension', () => {
      expect(generateTableNameFromUrl('https://example.com/data/my_data_file.csv')).toBe('my_data_file');
    });

    test('should extract filename and remove .tsv extension', () => {
      expect(generateTableNameFromUrl('https://example.com/data/another-file.tsv')).toBe('another_file');
    });

    test('should handle URLs with no extension', () => {
      expect(generateTableNameFromUrl('https://example.com/data/no_extension_here')).toBe('no_extension_here');
    });

    test('should handle complex URLs with query parameters and fragments', () => {
      expect(generateTableNameFromUrl('https://example.com/data/test_file.csv?param=value#fragment')).toBe('test_file');
    });

    test('should handle URLs with mixed case and maintain original case for valid characters', () => {
      expect(generateTableNameFromUrl('https://example.com/data/MixedCaseFile.CSV')).toBe('MixedCaseFile');
    });

    test('should handle file names with multiple dots', () => {
      expect(generateTableNameFromUrl('https://example.com/data/archive.tar.gz.csv')).toBe('archive_tar_gz');
    });

    test('should throw error if URL is empty or only contains path separators', () => {
      expect(() => generateTableNameFromUrl('')).toThrow('Table name cannot be nullish');
      expect(() => generateTableNameFromUrl('https://////')).toThrow('Table name cannot be nullish'); // or specific behavior
    });
  });

  describe('resolveTableNameForSource', () => {
    test('should throw error if source is nullish or invalid', () => {
      expect(() => resolveTableNameForSource(null)).toThrow('Invalid source');
      expect(() => resolveTableNameForSource(undefined)).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({})).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({url: 5678})).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({url: true})).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({tableName: '', url: ''})).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({tableName: 'foo'})).toThrow('Invalid source');
      expect(() => resolveTableNameForSource({tableName: 'foo', url: {}})).toThrow('Invalid source');
    });

    test('should prioritize tableName if both tableName and url are set on source', () => {
      expect(resolveTableNameForSource({tableName: 'TableName', url: 'https://example.com/data/UrlTableName'})).toBe('TableName');
    });

    test('should return url if tableName is not set', () => {
      expect(resolveTableNameForSource({url: 'https://example.com/data/UrlTableName'})).toBe('UrlTableName');
      expect(resolveTableNameForSource({tableName: '', url: 'https://example.com/data/UrlTableName'})).toBe('UrlTableName');
    });
  });

  describe('sanitizeTableName', () => {
    test('should throw error if tableName is nullish or contains no alphanumeric characters', () => {
      expect(() => sanitizeTableName(null)).toThrow('Table name cannot be nullish');
      expect(() => sanitizeTableName(undefined)).toThrow('Table name cannot be nullish');
      expect(() => sanitizeTableName({})).toThrow('Table name must be string');
      expect(() => sanitizeTableName('')).toThrow('Table name cannot be nullish');
      expect(() => sanitizeTableName('_-.,<>=')).toThrow('Table name must contain a minimum of one alphanumeric character');
    });

    test('should replace non-alphanumeric characters (except underscore) with underscore', () => {
      expect(sanitizeTableName('file-with-hyphens&spaces 123')).toBe('file_with_hyphens_spaces_123');
    });

    test('should prefix with "table_" if name starts with a number', () => {
      expect(sanitizeTableName('123_numeric_file')).toBe('table_123_numeric_file');
    });
  });

  // TODO: Add tests for createTable and insertData if feasible with mocking.
});
