import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { ParsedData, ExportOptions } from '../types';

export const exportToCSV = (data: ParsedData, options: ExportOptions): void => {
  const csv = Papa.unparse({
    fields: options.includeHeaders ? data.headers : undefined,
    data: data.rows
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToTSV = (data: ParsedData, options: ExportOptions): void => {
  const tsv = Papa.unparse({
    fields: options.includeHeaders ? data.headers : undefined,
    data: data.rows
  }, {
    delimiter: '\t'
  });

  const blob = new Blob([tsv], { type: 'text/tab-separated-values;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.tsv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToExcel = (data: ParsedData, options: ExportOptions): void => {
  const worksheet = XLSX.utils.json_to_sheet(data.rows, {
    header: data.headers,
    skipHeader: !options.includeHeaders
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  XLSX.writeFile(workbook, `${getBaseFileName(data.fileName)}.xlsx`);
};

export const exportToJSON = (data: ParsedData, options: ExportOptions): void => {
  const json = JSON.stringify(data.rows, null, 2);

  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToXML = (data: ParsedData, options: ExportOptions): void => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<data>\n';

  data.rows.forEach((row) => {
    xml += '  <record>\n';
    data.headers.forEach((header) => {
      const value = row[header];
      const escapedValue = String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

      let sanitizedHeader = header
        .replace(/[^a-zA-Z0-9_\-\.]/g, '_')
        .replace(/^[^a-zA-Z_]+/, '_')
        .replace(/^$/, 'field');

      if (!sanitizedHeader || sanitizedHeader.trim() === '') {
        sanitizedHeader = 'field';
      }

      xml += `    <${sanitizedHeader}>${escapedValue}</${sanitizedHeader}>\n`;
    });
    xml += '  </record>\n';
  });

  xml += '</data>';

  const blob = new Blob([xml], { type: 'application/xml;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.xml`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToIIF = (data: ParsedData, options: ExportOptions): void => {
  let iif = '!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tCLASS\tAMOUNT\tDOCNUM\tMEMO\n';
  iif += '!SPL\tSPLID\tTRNSTYPE\tDATE\tACCNT\tNAME\tCLASS\tAMOUNT\tDOCNUM\tMEMO\n';
  iif += '!ENDTRNS\n';

  data.rows.forEach((row, index) => {
    const values = data.headers.map(header => {
      const value = row[header];
      const strValue = String(value ?? '');
      return strValue.includes('\t') || strValue.includes('\n') ? `"${strValue}"` : strValue;
    });

    iif += 'TRNS\t' + values.join('\t') + '\n';
    iif += 'SPL\t' + values.join('\t') + '\n';
    iif += 'ENDTRNS\n';
  });

  const blob = new Blob([iif], { type: 'text/plain;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.iif`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToOFX = (data: ParsedData, options: ExportOptions): void => {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:]/g, '').split('.')[0];

  let ofx = 'OFXHEADER:100\n';
  ofx += 'DATA:OFXSGML\n';
  ofx += 'VERSION:102\n';
  ofx += 'SECURITY:NONE\n';
  ofx += 'ENCODING:USASCII\n';
  ofx += 'CHARSET:1252\n';
  ofx += 'COMPRESSION:NONE\n';
  ofx += 'OLDFILEUID:NONE\n';
  ofx += 'NEWFILEUID:NONE\n\n';
  ofx += '<OFX>\n';
  ofx += '  <SIGNONMSGSRSV1>\n';
  ofx += '    <SONRS>\n';
  ofx += '      <STATUS>\n';
  ofx += '        <CODE>0\n';
  ofx += '        <SEVERITY>INFO\n';
  ofx += '      </STATUS>\n';
  ofx += `      <DTSERVER>${timestamp}\n`;
  ofx += '      <LANGUAGE>ENG\n';
  ofx += '    </SONRS>\n';
  ofx += '  </SIGNONMSGSRSV1>\n';
  ofx += '  <BANKMSGSRSV1>\n';
  ofx += '    <STMTTRNRS>\n';
  ofx += '      <TRNUID>1\n';
  ofx += '      <STATUS>\n';
  ofx += '        <CODE>0\n';
  ofx += '        <SEVERITY>INFO\n';
  ofx += '      </STATUS>\n';
  ofx += '      <STMTRS>\n';
  ofx += '        <CURDEF>USD\n';
  ofx += '        <BANKTRANLIST>\n';

  data.rows.forEach((row, index) => {
    ofx += '          <STMTTRN>\n';
    data.headers.forEach((header) => {
      const value = row[header];
      const sanitizedHeader = header.toUpperCase().replace(/[^A-Z0-9]/g, '');
      ofx += `            <${sanitizedHeader}>${value ?? ''}\n`;
    });
    ofx += '          </STMTTRN>\n';
  });

  ofx += '        </BANKTRANLIST>\n';
  ofx += '      </STMTRS>\n';
  ofx += '    </STMTTRNRS>\n';
  ofx += '  </BANKMSGSRSV1>\n';
  ofx += '</OFX>\n';

  const blob = new Blob([ofx], { type: 'application/x-ofx;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.ofx`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToQBO = (data: ParsedData, options: ExportOptions): void => {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:]/g, '').split('.')[0];

  let qbo = '<?xml version="1.0" encoding="UTF-8"?>\n';
  qbo += '<?qbxml version="13.0"?>\n';
  qbo += '<QBXML>\n';
  qbo += '  <QBXMLMsgsRq onError="continueOnError">\n';
  qbo += '    <JournalEntryAddRq>\n';

  data.rows.forEach((row, index) => {
    qbo += '      <JournalEntryAdd>\n';
    qbo += `        <TxnDate>${now.toISOString().split('T')[0]}</TxnDate>\n`;
    qbo += `        <RefNumber>${index + 1}</RefNumber>\n`;

    data.headers.forEach((header) => {
      const value = row[header];
      const escapedValue = String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

      const sanitizedHeader = header.replace(/[^a-zA-Z0-9]/g, '');
      qbo += `        <${sanitizedHeader}>${escapedValue}</${sanitizedHeader}>\n`;
    });

    qbo += '      </JournalEntryAdd>\n';
  });

  qbo += '    </JournalEntryAddRq>\n';
  qbo += '  </QBXMLMsgsRq>\n';
  qbo += '</QBXML>\n';

  const blob = new Blob([qbo], { type: 'application/x-qbo;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${getBaseFileName(data.fileName)}.qbo`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportFile = (data: ParsedData, options: ExportOptions): void => {
  switch (options.format) {
    case 'csv':
      exportToCSV(data, options);
      break;
    case 'tsv':
      exportToTSV(data, options);
      break;
    case 'xlsx':
    case 'xls':
      exportToExcel(data, options);
      break;
    case 'json':
      exportToJSON(data, options);
      break;
    case 'xml':
      exportToXML(data, options);
      break;
    case 'iif':
      exportToIIF(data, options);
      break;
    case 'ofx':
      exportToOFX(data, options);
      break;
    case 'qbo':
      exportToQBO(data, options);
      break;
    default:
      throw new Error('Unsupported export format');
  }
};

const getBaseFileName = (fileName: string): string => {
  return fileName.split('.').slice(0, -1).join('.') || 'export';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
