import { generateTableNameFromUrl, sanitizeTableName, resolveTableNameForSource } from '../db.js';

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

    test('should replace non-alphanumeric characters (except underscore) with underscore', () => {
      expect(generateTableNameFromUrl('https://example.com/data/file-with-hyphens&spaces 123.csv')).toBe('file_with_hyphens_spaces_123');
    });

    test('should prefix with "table_" if name starts with a number', () => {
      expect(generateTableNameFromUrl('https://example.com/data/123_numeric_file.csv')).toBe('table_123_numeric_file');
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

    test('should return an empty string if URL is empty or only contains path separators', () => {
      expect(generateTableNameFromUrl('')).toBe('');
      expect(generateTableNameFromUrl('https://////')).toBe('');
    });
  });

  describe('sanitizeTableName', () => {
    test('should replace invalid characters with underscores', () => {
      expect(sanitizeTableName('my-table name!')).toBe('my_table_name_');
    });

    test('should prefix when starting with a number', () => {
      expect(sanitizeTableName('123table')).toBe('table_123table');
    });

    test('should return empty string for falsy values', () => {
      expect(sanitizeTableName('')).toBe('');
      expect(sanitizeTableName(null)).toBe('');
      expect(sanitizeTableName(undefined)).toBe('');
    });
  });

  describe('resolveTableNameForSource', () => {
    test('should use provided table name when available', () => {
      expect(resolveTableNameForSource({ url: 'https://example.com/data.csv', tableName: 'custom_table' })).toBe('custom_table');
    });

    test('should sanitize provided table name', () => {
      expect(resolveTableNameForSource({ url: 'https://example.com/data.csv', tableName: 'Custom Table' })).toBe('Custom_Table');
    });

    test('should fall back to URL derived name when table name missing', () => {
      expect(resolveTableNameForSource({ url: 'https://example.com/another-file.csv' })).toBe('another_file');
    });

    test('should return empty string when neither table name nor url produce a value', () => {
      expect(resolveTableNameForSource({ url: '' })).toBe('');
      expect(resolveTableNameForSource(null)).toBe('');
    });
  });
});
