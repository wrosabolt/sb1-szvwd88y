import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { ParsedData, FileFormat } from '../types';

export const detectFileFormat = (file: File): FileFormat | null => {
  const extension = file.name.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'csv':
      return 'csv';
    case 'xlsx':
      return 'xlsx';
    case 'xls':
      return 'xls';
    case 'json':
      return 'json';
    case 'tsv':
    case 'txt':
      return 'tsv';
    case 'xml':
      return 'xml';
    default:
      return null;
  }
};

export const parseCSV = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message));
          return;
        }

        const headers = results.meta.fields || [];
        const rows = (results.data as Record<string, any>[]).map(normalizeRowData);

        resolve({
          headers,
          rows,
          format: 'csv',
          fileName: file.name,
          fileSize: file.size
        });
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

export const parseTSV = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      delimiter: '\t',
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message));
          return;
        }

        const headers = results.meta.fields || [];
        const rows = (results.data as Record<string, any>[]).map(normalizeRowData);

        resolve({
          headers,
          rows,
          format: 'tsv',
          fileName: file.name,
          fileSize: file.size
        });
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

const normalizeTimeValue = (value: any, columnName: string): any => {
  const isTimeColumn = columnName.toLowerCase().includes('time');

  if (!isTimeColumn) {
    return value;
  }

  if (typeof value === 'string') {
    const timePattern = /^(\d{1,6})$/;
    const match = value.match(timePattern);

    if (match) {
      const digits = match[1].padStart(6, '0');
      const hours = digits.substring(0, 2);
      const minutes = digits.substring(2, 4);
      const seconds = digits.substring(4, 6);
      return `${hours}:${minutes}:${seconds}`;
    }
  } else if (typeof value === 'number') {
    const str = String(Math.floor(value)).padStart(6, '0');
    if (str.length === 6) {
      const hours = str.substring(0, 2);
      const minutes = str.substring(2, 4);
      const seconds = str.substring(4, 6);
      return `${hours}:${minutes}:${seconds}`;
    }
  }

  return value;
};

const normalizeRowData = (row: Record<string, any>): Record<string, any> => {
  const normalizedRow: Record<string, any> = {};

  Object.keys(row).forEach((key) => {
    normalizedRow[key] = normalizeTimeValue(row[key], key);
  });

  return normalizedRow;
};

export const parseExcel = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, {
          type: 'array',
          cellDates: true,
          cellNF: false,
          cellStyles: false
        });

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        if (jsonData.length === 0) {
          reject(new Error('Excel file is empty'));
          return;
        }

        const headers = Object.keys(jsonData[0] as Record<string, any>);
        const rows = (jsonData as Record<string, any>[]).map(normalizeRowData);

        resolve({
          headers,
          rows,
          format: file.name.endsWith('.xlsx') ? 'xlsx' : 'xls',
          fileName: file.name,
          fileSize: file.size
        });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsArrayBuffer(file);
  });
};

export const parseJSON = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const jsonData = JSON.parse(text);

        let rows: Record<string, any>[];

        if (Array.isArray(jsonData)) {
          rows = jsonData;
        } else if (typeof jsonData === 'object') {
          rows = [jsonData];
        } else {
          reject(new Error('Invalid JSON format. Expected array or object.'));
          return;
        }

        if (rows.length === 0) {
          reject(new Error('JSON file contains no data'));
          return;
        }

        const headers = Object.keys(rows[0]);

        resolve({
          headers,
          rows,
          format: 'json',
          fileName: file.name,
          fileSize: file.size
        });
      } catch (error) {
        reject(new Error('Invalid JSON format'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
};

export const parseXML = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;

        if (!text || text.trim().length === 0) {
          reject(new Error('XML file is empty'));
          return;
        }

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(text, 'application/xml');

        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
          console.error('XML Parser Error:', parserError.textContent);
          reject(new Error(`Invalid XML format: ${parserError.textContent || 'Unknown error'}`));
          return;
        }

        let recordElements = xmlDoc.querySelectorAll('record');

        if (recordElements.length === 0) {
          const rootElement = xmlDoc.documentElement;
          if (rootElement && rootElement.children.length > 0) {
            const firstChild = rootElement.children[0];
            if (firstChild.children.length > 0) {
              recordElements = rootElement.children;
            }
          }
        }

        if (recordElements.length === 0) {
          reject(new Error('No records found in XML file. Expected <record> elements or a valid structure.'));
          return;
        }

        const rows: Record<string, any>[] = [];
        const headersSet = new Set<string>();

        recordElements.forEach((record) => {
          const row: Record<string, any> = {};
          const children = record.children;

          for (let i = 0; i < children.length; i++) {
            const child = children[i];
            const tagName = child.tagName;
            const textContent = child.textContent || '';

            headersSet.add(tagName);

            if (textContent.trim() === '') {
              row[tagName] = '';
            } else {
              const numValue = Number(textContent);
              if (!isNaN(numValue) && textContent.trim() !== '' && !textContent.includes(':') && !/^0+$/.test(textContent.trim())) {
                row[tagName] = numValue;
              } else if (textContent.toLowerCase() === 'true') {
                row[tagName] = true;
              } else if (textContent.toLowerCase() === 'false') {
                row[tagName] = false;
              } else {
                row[tagName] = textContent;
              }
            }
          }

          rows.push(row);
        });

        const headers = Array.from(headersSet);

        if (headers.length === 0) {
          reject(new Error('No data columns found in XML file'));
          return;
        }

        resolve({
          headers,
          rows,
          format: 'xml',
          fileName: file.name,
          fileSize: file.size
        });
      } catch (error) {
        reject(new Error('Failed to parse XML file'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
};

export const parseFile = async (file: File): Promise<ParsedData> => {
  const format = detectFileFormat(file);

  if (!format) {
    throw new Error('Unsupported file format. Please upload CSV, Excel, JSON, TSV, or XML files.');
  }

  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(`File is too large. Maximum file size is ${maxSize / (1024 * 1024)}MB`);
  }

  switch (format) {
    case 'csv':
      return parseCSV(file);
    case 'tsv':
      return parseTSV(file);
    case 'xlsx':
    case 'xls':
      return parseExcel(file);
    case 'json':
      return parseJSON(file);
    case 'xml':
      return parseXML(file);
    default:
      throw new Error('Unsupported file format');
  }
};
