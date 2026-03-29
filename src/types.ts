export type FileFormat = 'csv' | 'xlsx' | 'xls' | 'json' | 'tsv' | 'xml' | 'iif' | 'ofx' | 'qbo';

export interface ParsedData {
  headers: string[];
  rows: Record<string, any>[];
  format: FileFormat;
  fileName: string;
  fileSize: number;
}

export interface ValidationError {
  row: number;
  column: string;
  message: string;
  howToFix: string;
  type: 'error' | 'warning';
}

export interface TransformationAction {
  type: string;
  description: string;
  timestamp: number;
  previousState?: ParsedData;
}

export interface ExportOptions {
  format: FileFormat;
  encoding: 'utf-8' | 'latin1';
  includeHeaders: boolean;
}
