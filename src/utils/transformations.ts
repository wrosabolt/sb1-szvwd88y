import { ParsedData } from '../types';

export const removeDuplicates = (data: ParsedData): ParsedData => {
  const seen = new Set<string>();
  const uniqueRows = data.rows.filter((row) => {
    const key = JSON.stringify(row);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });

  return {
    ...data,
    rows: uniqueRows
  };
};

export const removeEmptyRows = (data: ParsedData): ParsedData => {
  const nonEmptyRows = data.rows.filter((row) => {
    return Object.values(row).some((value) => {
      if (value === null || value === undefined) return false;
      if (typeof value === 'string') return value.trim() !== '';
      return true;
    });
  });

  return {
    ...data,
    rows: nonEmptyRows
  };
};

export const trimWhitespace = (data: ParsedData): ParsedData => {
  const trimmedRows = data.rows.map((row) => {
    const trimmedRow: Record<string, any> = {};
    Object.keys(row).forEach((key) => {
      const value = row[key];
      trimmedRow[key] = typeof value === 'string' ? value.trim() : value;
    });
    return trimmedRow;
  });

  return {
    ...data,
    rows: trimmedRows
  };
};

export const changeCase = (
  data: ParsedData,
  caseType: 'upper' | 'lower' | 'title',
  columns?: string[] | null
): ParsedData => {
  const transformedRows = data.rows.map((row) => {
    const transformedRow: Record<string, any> = {};
    Object.keys(row).forEach((key) => {
      const value = row[key];
      const shouldTransform = !columns || columns.length === 0 || columns.includes(key);

      if (typeof value === 'string' && shouldTransform) {
        switch (caseType) {
          case 'upper':
            transformedRow[key] = value.toUpperCase();
            break;
          case 'lower':
            transformedRow[key] = value.toLowerCase();
            break;
          case 'title':
            transformedRow[key] = value
              .toLowerCase()
              .split(' ')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
            break;
        }
      } else {
        transformedRow[key] = value;
      }
    });
    return transformedRow;
  });

  return {
    ...data,
    rows: transformedRows
  };
};

export const findAndReplace = (
  data: ParsedData,
  findText: string,
  replaceText: string,
  column?: string
): ParsedData => {
  const transformedRows = data.rows.map((row) => {
    const transformedRow: Record<string, any> = {};
    Object.keys(row).forEach((key) => {
      const value = row[key];
      if (typeof value === 'string' && (!column || key === column)) {
        transformedRow[key] = value.replace(new RegExp(findText, 'g'), replaceText);
      } else {
        transformedRow[key] = value;
      }
    });
    return transformedRow;
  });

  return {
    ...data,
    rows: transformedRows
  };
};

export const filterRows = (
  data: ParsedData,
  column: string,
  condition: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'notEmpty',
  value?: string
): ParsedData => {
  const filteredRows = data.rows.filter((row) => {
    const cellValue = row[column];

    if (condition === 'notEmpty') {
      return cellValue !== null && cellValue !== undefined && cellValue !== '';
    }

    if (typeof cellValue !== 'string') {
      return false;
    }

    const cellStr = cellValue.toLowerCase();
    const valueStr = (value || '').toLowerCase();

    switch (condition) {
      case 'equals':
        return cellStr === valueStr;
      case 'contains':
        return cellStr.includes(valueStr);
      case 'startsWith':
        return cellStr.startsWith(valueStr);
      case 'endsWith':
        return cellStr.endsWith(valueStr);
      default:
        return false;
    }
  });

  return {
    ...data,
    rows: filteredRows
  };
};

export const sortByColumn = (
  data: ParsedData,
  column: string,
  direction: 'asc' | 'desc'
): ParsedData => {
  const sortedRows = [...data.rows].sort((a, b) => {
    const aVal = a[column];
    const bVal = b[column];

    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return direction === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    return 0;
  });

  return {
    ...data,
    rows: sortedRows
  };
};

export const splitColumn = (
  data: ParsedData,
  column: string,
  delimiter: string,
  newColumnNames: string[]
): ParsedData => {
  const newHeaders = [...data.headers.filter((h) => h !== column), ...newColumnNames];

  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    const value = row[column];

    if (typeof value === 'string') {
      const parts = value.split(delimiter);
      newColumnNames.forEach((name, index) => {
        newRow[name] = parts[index] || '';
      });
    } else {
      newColumnNames.forEach((name) => {
        newRow[name] = '';
      });
    }

    delete newRow[column];
    return newRow;
  });

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

export const mergeColumns = (
  data: ParsedData,
  columns: string[],
  newColumnName: string,
  separator: string = ' '
): ParsedData => {
  const newHeaders = [...data.headers.filter((h) => !columns.includes(h)), newColumnName];

  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    const values = columns.map((col) => {
      const val = row[col];
      return val !== null && val !== undefined ? String(val) : '';
    });

    newRow[newColumnName] = values.join(separator);

    columns.forEach((col) => delete newRow[col]);
    return newRow;
  });

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

export const addCalculatedColumn = (
  data: ParsedData,
  newColumnName: string,
  formula: string,
  sourceColumns: string[]
): ParsedData => {
  const newHeaders = [...data.headers, newColumnName];

  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };

    try {
      let result: any = '';

      if (formula === 'concatenate') {
        result = sourceColumns
          .map((col) => {
            const val = row[col];
            return val !== null && val !== undefined ? String(val) : '';
          })
          .join(' ');
      } else if (formula === 'sum') {
        result = sourceColumns.reduce((sum, col) => {
          const val = row[col];
          const num = typeof val === 'number' ? val : parseFloat(String(val));
          return sum + (isNaN(num) ? 0 : num);
        }, 0);
      } else if (formula === 'average') {
        const values = sourceColumns.map((col) => {
          const val = row[col];
          return typeof val === 'number' ? val : parseFloat(String(val));
        }).filter((v) => !isNaN(v));
        result = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
      } else if (formula === 'count') {
        result = sourceColumns.filter((col) => {
          const val = row[col];
          return val !== null && val !== undefined && val !== '';
        }).length;
      }

      newRow[newColumnName] = result;
    } catch (error) {
      newRow[newColumnName] = '';
    }

    return newRow;
  });

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

const parseDate = (value: any): Date | null => {
  if (!value) return null;

  if (value instanceof Date) {
    return !isNaN(value.getTime()) ? value : null;
  }

  if (typeof value === 'number') {
    if (value > 25569 && value < 60000) {
      return new Date((value - 25569) * 86400 * 1000);
    }
    if (value > 1000000000000) {
      return new Date(value);
    }
    return null;
  }

  const str = String(value).trim();
  if (!str) return null;

  let date = new Date(str);
  if (!isNaN(date.getTime())) {
    return date;
  }

  const patterns = [
    /^(\d{4})-(\d{2})-(\d{2})$/,
    /^(\d{2})\/(\d{2})\/(\d{4})$/,
    /^(\d{2})-(\d{2})-(\d{4})$/,
    /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/,
    /^(\d{1,2})-(\d{1,2})-(\d{2,4})$/,
  ];

  for (const pattern of patterns) {
    const match = str.match(pattern);
    if (match) {
      let year: number, month: number, day: number;

      if (match[1].length === 4) {
        year = parseInt(match[1], 10);
        month = parseInt(match[2], 10) - 1;
        day = parseInt(match[3], 10);
      } else {
        const part1 = parseInt(match[1], 10);
        const part2 = parseInt(match[2], 10);
        let part3 = parseInt(match[3], 10);

        if (part3 < 100) {
          part3 += part3 < 50 ? 2000 : 1900;
        }

        if (part1 > 12) {
          day = part1;
          month = part2 - 1;
          year = part3;
        } else if (part2 > 12) {
          month = part1 - 1;
          day = part2;
          year = part3;
        } else {
          month = part1 - 1;
          day = part2;
          year = part3;
        }
      }

      date = new Date(year, month, day);
      if (!isNaN(date.getTime())) {
        return date;
      }
    }
  }

  return null;
};

export const formatDates = (
  data: ParsedData,
  column: string,
  inputFormat: string,
  outputFormat: string
): ParsedData => {
  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    const value = row[column];

    const date = parseDate(value);

    if (date) {
      switch (outputFormat) {
        case 'YYYY-MM-DD':
          newRow[column] = date.toISOString().split('T')[0];
          break;
        case 'MM/DD/YYYY':
          newRow[column] = `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}/${date.getFullYear()}`;
          break;
        case 'DD/MM/YYYY':
          newRow[column] = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
          break;
        case 'ISO':
          newRow[column] = date.toISOString();
          break;
        case 'Long':
          newRow[column] = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
          break;
        default:
          newRow[column] = date.toISOString().split('T')[0];
      }
    }

    return newRow;
  });

  return {
    ...data,
    rows: transformedRows
  };
};

export const removeColumn = (data: ParsedData, column: string): ParsedData => {
  const newHeaders = data.headers.filter((h) => h !== column);

  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    delete newRow[column];
    return newRow;
  });

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

export const renameColumn = (
  data: ParsedData,
  oldName: string,
  newName: string
): ParsedData => {
  const newHeaders = data.headers.map((h) => h === oldName ? newName : h);

  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = {};
    Object.keys(row).forEach((key) => {
      newRow[key === oldName ? newName : key] = row[key];
    });
    return newRow;
  });

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

export const convertDataType = (
  data: ParsedData,
  column: string,
  targetType: 'string' | 'number' | 'boolean' | 'date'
): ParsedData => {
  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    const value = row[column];

    try {
      switch (targetType) {
        case 'string':
          newRow[column] = value !== null && value !== undefined ? String(value) : '';
          break;
        case 'number':
          if (typeof value === 'number') {
            newRow[column] = value;
          } else if (typeof value === 'string') {
            const num = parseFloat(value);
            newRow[column] = isNaN(num) ? 0 : num;
          } else {
            newRow[column] = 0;
          }
          break;
        case 'boolean':
          if (typeof value === 'boolean') {
            newRow[column] = value;
          } else if (typeof value === 'string') {
            const lower = value.toLowerCase();
            newRow[column] = lower === 'true' || lower === 'yes' || lower === '1';
          } else if (typeof value === 'number') {
            newRow[column] = value !== 0;
          } else {
            newRow[column] = false;
          }
          break;
        case 'date':
          if (value instanceof Date) {
            newRow[column] = value;
          } else if (value) {
            const date = new Date(String(value));
            newRow[column] = isNaN(date.getTime()) ? value : date;
          }
          break;
      }
    } catch (error) {
      // Keep original value if conversion fails
    }

    return newRow;
  });

  return {
    ...data,
    rows: transformedRows
  };
};

export const addColumn = (
  data: ParsedData,
  columnName: string,
  defaultValue: any = ''
): ParsedData => {
  const newHeaders = [...data.headers, columnName];

  const transformedRows = data.rows.map((row) => ({
    ...row,
    [columnName]: defaultValue
  }));

  return {
    ...data,
    headers: newHeaders,
    rows: transformedRows
  };
};

export const fillEmptyCells = (
  data: ParsedData,
  column: string,
  fillValue: string,
  method: 'value' | 'forward' | 'backward' = 'value'
): ParsedData => {
  const transformedRows = [...data.rows];

  if (method === 'value') {
    transformedRows.forEach((row) => {
      if (row[column] === null || row[column] === undefined || row[column] === '') {
        row[column] = fillValue;
      }
    });
  } else if (method === 'forward') {
    let lastValue = fillValue;
    transformedRows.forEach((row) => {
      if (row[column] !== null && row[column] !== undefined && row[column] !== '') {
        lastValue = row[column];
      } else {
        row[column] = lastValue;
      }
    });
  } else if (method === 'backward') {
    let lastValue = fillValue;
    for (let i = transformedRows.length - 1; i >= 0; i--) {
      if (transformedRows[i][column] !== null &&
          transformedRows[i][column] !== undefined &&
          transformedRows[i][column] !== '') {
        lastValue = transformedRows[i][column];
      } else {
        transformedRows[i][column] = lastValue;
      }
    }
  }

  return {
    ...data,
    rows: transformedRows
  };
};

export const formatTime = (
  data: ParsedData,
  column: string
): ParsedData => {
  const transformedRows = data.rows.map((row) => {
    const newRow: Record<string, any> = { ...row };
    const value = row[column];

    if (value !== null && value !== undefined && value !== '') {
      if (typeof value === 'string') {
        const timePattern = /^(\d{1,6})$/;
        const match = value.match(timePattern);

        if (match) {
          const digits = match[1].padStart(6, '0');
          const hours = digits.substring(0, 2);
          const minutes = digits.substring(2, 4);
          const seconds = digits.substring(4, 6);
          newRow[column] = `${hours}:${minutes}:${seconds}`;
        }
      } else if (typeof value === 'number') {
        const str = String(Math.floor(value)).padStart(6, '0');
        if (str.length === 6) {
          const hours = str.substring(0, 2);
          const minutes = str.substring(2, 4);
          const seconds = str.substring(4, 6);
          newRow[column] = `${hours}:${minutes}:${seconds}`;
        }
      }
    }

    return newRow;
  });

  return {
    ...data,
    rows: transformedRows
  };
};
