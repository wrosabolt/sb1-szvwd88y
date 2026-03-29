import { useState } from 'react';
import { Download, FileDown } from 'lucide-react';
import { FileFormat } from '../types';

interface ExportPanelProps {
  onExport: (format: FileFormat, includeHeaders: boolean) => void;
  disabled: boolean;
  rowCount: number;
}

export const ExportPanel = ({ onExport, disabled, rowCount }: ExportPanelProps) => {
  const [selectedFormat, setSelectedFormat] = useState<FileFormat>('csv');
  const [includeHeaders, setIncludeHeaders] = useState(true);

  const handleExport = () => {
    onExport(selectedFormat, includeHeaders);
  };

  const formats: { value: FileFormat; label: string; description: string }[] = [
    { value: 'csv', label: 'CSV', description: 'Comma-separated values' },
    { value: 'xlsx', label: 'Excel (.xlsx)', description: 'Excel spreadsheet' },
    { value: 'json', label: 'JSON', description: 'JavaScript Object Notation' },
    { value: 'tsv', label: 'TSV', description: 'Tab-separated values' },
    { value: 'xml', label: 'XML', description: 'Extensible Markup Language' },
    { value: 'iif', label: 'IIF', description: 'Intuit Interchange Format' },
    { value: 'ofx', label: 'OFX', description: 'Open Financial Exchange' },
    { value: 'qbo', label: 'QBO', description: 'QuickBooks Web Connect' }
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center font-heading">
          <FileDown className="w-5 h-5 mr-2 text-green-400" />
          Export Data
        </h3>
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={includeHeaders}
            onChange={(e) => setIncludeHeaders(e.target.checked)}
            className="w-5 h-5 rounded border-gray-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800"
          />
          <span className="text-sm text-gray-300">Include column headers</span>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
        {formats.map((format) => (
          <button
            key={format.value}
            onClick={() => setSelectedFormat(format.value)}
            className={`p-4 rounded-lg cursor-pointer transition-all text-center border-2 ${
              selectedFormat === format.value
                ? 'bg-gradient-to-r from-blue-500/20 to-emerald-600/20 border-blue-500'
                : 'bg-gray-700 border-transparent hover:border-gray-600'
            }`}
          >
            <div className="text-white font-bold text-base">{format.label}</div>
            <div className="text-xs text-gray-400 mt-1">{format.description}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleExport}
          disabled={disabled || rowCount === 0}
          className="flex items-center justify-center px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold transition-all shadow-lg hover:shadow-xl"
        >
          <Download className="w-5 h-5 mr-2" />
          Export {rowCount} {rowCount === 1 ? 'Row' : 'Rows'}
        </button>
      </div>
    </div>
  );
};
