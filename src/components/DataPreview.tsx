import { ParsedData } from '../types';
import { Table, FileType } from 'lucide-react';
import { formatFileSize } from '../utils/fileExporter';

interface DataPreviewProps {
  data: ParsedData;
  maxRows?: number;
}

export const DataPreview = ({ data }: DataPreviewProps) => {
  const getFormatIcon = () => {
    switch (data.format) {
      case 'csv':
        return 'CSV';
      case 'xlsx':
      case 'xls':
        return 'Excel';
      case 'json':
        return 'JSON';
      case 'tsv':
        return 'TSV';
      default:
        return data.format.toUpperCase();
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="bg-gray-800 rounded-t-lg p-4 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileType className="w-5 h-5 text-blue-400" />
            <div>
              <h3 className="text-lg font-semibold text-white font-heading">{data.fileName}</h3>
              <p className="text-sm text-gray-400">
                {formatFileSize(data.fileSize)} • {getFormatIcon()} • {data.rows.length} rows × {data.headers.length} columns
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Table className="w-5 h-5 text-purple-400" />
            <span className="text-sm text-gray-400">
              Viewing all {data.rows.length} rows
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-b-lg overflow-hidden flex-1 min-h-0">
        <div className="overflow-auto h-full max-h-[calc(100vh-300px)]">
          <table className="w-full">
            <thead className="sticky top-0 z-10">
              <tr className="bg-gray-800">
                <th className="sticky left-0 z-20 bg-gray-800 px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider border-r border-gray-700">
                  #
                </th>
                {data.headers.map((header, index) => (
                  <th
                    key={index}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider whitespace-nowrap border-r border-gray-700 last:border-r-0"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {data.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-800/50 transition-colors"
                >
                  <td className="sticky left-0 z-10 bg-gray-900 hover:bg-gray-800/50 px-4 py-3 text-sm text-gray-400 font-mono border-r border-gray-800">
                    {rowIndex + 1}
                  </td>
                  {data.headers.map((header, colIndex) => {
                    const value = row[header];
                    const displayValue =
                      value === null || value === undefined
                        ? ''
                        : String(value);

                    return (
                      <td
                        key={colIndex}
                        className="px-4 py-3 text-sm text-gray-300 whitespace-nowrap border-r border-gray-800 last:border-r-0"
                        title={displayValue}
                      >
                        {displayValue}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
