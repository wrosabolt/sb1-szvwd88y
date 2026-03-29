import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { FileUpload } from './components/FileUpload';
import { DataPreview } from './components/DataPreview';
import { TransformationPanel } from './components/TransformationPanel';
import { ExportPanel } from './components/ExportPanel';
import { UserGuide } from './components/UserGuide';
import { ParsedData, FileFormat, TransformationAction } from './types';
import { parseFile } from './utils/fileParser';
import { exportFile } from './utils/fileExporter';
import {
  removeDuplicates,
  removeEmptyRows,
  trimWhitespace,
  changeCase,
  findAndReplace,
  filterRows,
  sortByColumn,
  splitColumn,
  mergeColumns,
  addCalculatedColumn,
  formatDates,
  removeColumn,
  renameColumn,
  convertDataType,
  addColumn,
  fillEmptyCells,
  formatTime
} from './utils/transformations';
import { Undo2, Redo2, AlertCircle, CheckCircle, Zap, RotateCcw } from 'lucide-react';

function App() {
  const [data, setData] = useState<ParsedData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [history, setHistory] = useState<TransformationAction[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showGuide, setShowGuide] = useState(false);

  const handleFileSelect = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const parsedData = await parseFile(file);
      setData(parsedData);
      setHistory([]);
      setHistoryIndex(-1);
      setSuccess(`Successfully loaded ${parsedData.rows.length} rows from ${file.name}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse file');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveToHistory = useCallback((action: string, newData: ParsedData) => {
    setHistory((prev) => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push({
        type: action,
        description: action,
        timestamp: Date.now(),
        previousState: data || undefined
      });
      return newHistory;
    });
    setHistoryIndex((prev) => prev + 1);
    setData(newData);
  }, [data, historyIndex]);

  const handleTransform = useCallback((type: string, options?: any) => {
    if (!data) return;

    try {
      let transformedData: ParsedData;

      switch (type) {
        case 'removeDuplicates':
          transformedData = removeDuplicates(data);
          setSuccess(`Removed ${data.rows.length - transformedData.rows.length} duplicate rows`);
          break;
        case 'removeEmpty':
          transformedData = removeEmptyRows(data);
          setSuccess(`Removed ${data.rows.length - transformedData.rows.length} empty rows`);
          break;
        case 'trimWhitespace':
          transformedData = trimWhitespace(data);
          setSuccess('Trimmed whitespace from all text fields');
          break;
        case 'changeCase':
          transformedData = changeCase(data, options.caseType, options.columns);
          if (!options.columns || options.columns.length === 0) {
            setSuccess(`Changed all text to ${options.caseType} case`);
          } else {
            setSuccess(`Changed ${options.columns.length} column(s) to ${options.caseType} case`);
          }
          break;
        case 'findReplace':
          transformedData = findAndReplace(data, options.findText, options.replaceText);
          setSuccess(`Replaced "${options.findText}" with "${options.replaceText}"`);
          break;
        case 'filter':
          transformedData = filterRows(data, options.column, options.condition, options.value);
          setSuccess(`Filtered to ${transformedData.rows.length} rows`);
          break;
        case 'sort':
          transformedData = sortByColumn(data, options.column, options.direction);
          setSuccess(`Sorted by ${options.column} (${options.direction === 'asc' ? 'ascending' : 'descending'})`);
          break;
        case 'splitColumn':
          transformedData = splitColumn(data, options.column, options.delimiter, options.newColumnNames);
          setSuccess(`Split column "${options.column}" into ${options.newColumnNames.length} new columns`);
          break;
        case 'mergeColumns':
          transformedData = mergeColumns(data, options.columns, options.newColumnName, options.separator);
          setSuccess(`Merged ${options.columns.length} columns into "${options.newColumnName}"`);
          break;
        case 'addCalculatedColumn':
          transformedData = addCalculatedColumn(data, options.newColumnName, options.formula, options.sourceColumns);
          setSuccess(`Added calculated column "${options.newColumnName}" using ${options.formula}`);
          break;
        case 'formatDates':
          transformedData = formatDates(data, options.column, options.inputFormat, options.outputFormat);
          setSuccess(`Formatted dates in column "${options.column}"`);
          break;
        case 'removeColumn':
          transformedData = removeColumn(data, options.column);
          setSuccess(`Removed column "${options.column}"`);
          break;
        case 'renameColumn':
          transformedData = renameColumn(data, options.oldName, options.newName);
          setSuccess(`Renamed column "${options.oldName}" to "${options.newName}"`);
          break;
        case 'convertDataType':
          transformedData = convertDataType(data, options.column, options.targetType);
          setSuccess(`Converted column "${options.column}" to ${options.targetType}`);
          break;
        case 'addColumn':
          transformedData = addColumn(data, options.columnName, options.defaultValue);
          setSuccess(`Added new column "${options.columnName}"`);
          break;
        case 'fillEmptyCells':
          transformedData = fillEmptyCells(data, options.column, options.fillValue, options.method);
          setSuccess(`Filled empty cells in column "${options.column}"`);
          break;
        case 'formatTime':
          transformedData = formatTime(data, options.column);
          setSuccess(`Formatted time values in column "${options.column}"`);
          break;
        default:
          return;
      }

      saveToHistory(type, transformedData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transformation failed');
    }
  }, [data, saveToHistory]);

  const handleUndo = useCallback(() => {
    if (historyIndex >= 0 && history[historyIndex]?.previousState) {
      setData(history[historyIndex].previousState!);
      setHistoryIndex((prev) => prev - 1);
      setSuccess('Undo successful');
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((prev) => prev + 1);
      setData(data);
      setSuccess('Redo successful');
    }
  }, [history, historyIndex, data]);

  const handleExport = useCallback((format: FileFormat, includeHeaders: boolean) => {
    if (!data) return;

    try {
      exportFile(data, {
        format,
        encoding: 'utf-8',
        includeHeaders
      });
      setSuccess(`Successfully exported ${data.rows.length} rows as ${format.toUpperCase()}`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    }
  }, [data]);

  const handleReset = useCallback(() => {
    setData(null);
    setError(null);
    setSuccess(null);
    setHistory([]);
    setHistoryIndex(-1);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 font-body">
      <Navbar onOpenGuide={() => setShowGuide(true)} />
      <UserGuide isOpen={showGuide} onClose={() => setShowGuide(false)} />

      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <img
              src="/Excel Export Rebel_ Logo-1.png"
              alt="Excel Export Rebel"
              className="w-16 h-16 mr-4"
            />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent font-heading">
              Excel Export Rebel
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transform your data with ease. Import from multiple formats, apply transformations, and export to your preferred format.
          </p>
        </header>

        {error && (
          <div className="max-w-4xl mx-auto mb-6 p-4 bg-red-900/30 border border-red-500 rounded-lg flex items-start">
            <AlertCircle className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h4 className="text-red-400 font-semibold mb-1 font-heading">Error</h4>
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="max-w-4xl mx-auto mb-6 p-4 bg-green-900/30 border border-green-500 rounded-lg flex items-start">
            <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-green-300 text-sm">{success}</p>
            </div>
          </div>
        )}

        {!data && (
          <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />
        )}

        {data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleUndo}
                  disabled={historyIndex < 0}
                  className="flex items-center px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all border border-gray-700"
                  title="Undo (Ctrl+Z)"
                >
                  <Undo2 className="w-4 h-4 mr-2" />
                  Undo
                </button>
                <button
                  onClick={handleRedo}
                  disabled={historyIndex >= history.length - 1}
                  className="flex items-center px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all border border-gray-700"
                  title="Redo (Ctrl+Y)"
                >
                  <Redo2 className="w-4 h-4 mr-2" />
                  Redo
                </button>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white transition-all border border-gray-700"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              <div className="lg:col-span-3">
                <DataPreview data={data} />
              </div>

              <div>
                <TransformationPanel
                  onTransform={handleTransform}
                  disabled={isLoading}
                  columns={data.headers}
                />
              </div>
            </div>

            <div className="max-w-7xl mx-auto">
              <ExportPanel
                onExport={handleExport}
                disabled={isLoading}
                rowCount={data.rows.length}
              />
            </div>
          </div>
        )}

        <footer className="text-center mt-16 text-gray-500 text-sm">
          <p>Privacy-first data processing. All transformations happen in your browser.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
