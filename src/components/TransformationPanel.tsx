import { useState } from 'react';
import {
  Eraser,
  Trash2,
  Scissors,
  SortAsc,
  Filter,
  FileSearch,
  Type,
  Columns,
  Merge,
  Calculator,
  Calendar,
  Edit3,
  XCircle,
  PlusCircle,
  Database,
  Droplet,
  Clock
} from 'lucide-react';

interface TransformationPanelProps {
  onTransform: (type: string, options?: any) => void;
  disabled: boolean;
  columns: string[];
}

export const TransformationPanel = ({
  onTransform,
  disabled,
  columns
}: TransformationPanelProps) => {
  const [activePanel, setActivePanel] = useState<string | null>(null);

  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');

  const [filterColumn, setFilterColumn] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [filterCondition, setFilterCondition] = useState<'equals' | 'contains' | 'startsWith' | 'endsWith' | 'notEmpty'>('contains');

  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const [caseType, setCaseType] = useState<'upper' | 'lower' | 'title'>('upper');
  const [caseColumns, setCaseColumns] = useState<string[]>([]);

  const [splitColumn, setSplitColumn] = useState('');
  const [splitDelimiter, setSplitDelimiter] = useState(',');
  const [splitNames, setSplitNames] = useState('');

  const [mergeColumns, setMergeColumns] = useState<string[]>([]);
  const [mergeNewName, setMergeNewName] = useState('');
  const [mergeSeparator, setMergeSeparator] = useState(' ');

  const [calcNewName, setCalcNewName] = useState('');
  const [calcFormula, setCalcFormula] = useState<'sum' | 'average' | 'count' | 'concatenate'>('sum');
  const [calcColumns, setCalcColumns] = useState<string[]>([]);

  const [dateColumn, setDateColumn] = useState('');
  const [dateFormat, setDateFormat] = useState('YYYY-MM-DD');

  const [removeCol, setRemoveCol] = useState('');

  const [renameOld, setRenameOld] = useState('');
  const [renameNew, setRenameNew] = useState('');

  const [convertColumn, setConvertColumn] = useState('');
  const [convertType, setConvertType] = useState<'string' | 'number' | 'boolean' | 'date'>('string');

  const [addColName, setAddColName] = useState('');
  const [addColValue, setAddColValue] = useState('');

  const [fillColumn, setFillColumn] = useState('');
  const [fillValue, setFillValue] = useState('');
  const [fillMethod, setFillMethod] = useState<'value' | 'forward' | 'backward'>('value');

  const [timeColumn, setTimeColumn] = useState('');

  const togglePanel = (panel: string) => {
    setActivePanel(activePanel === panel ? null : panel);
  };

  const handleFindReplace = () => {
    if (findText) {
      onTransform('findReplace', { findText, replaceText });
      setFindText('');
      setReplaceText('');
      setActivePanel(null);
    }
  };

  const handleFilter = () => {
    if (filterColumn) {
      onTransform('filter', { column: filterColumn, condition: filterCondition, value: filterValue });
      setActivePanel(null);
    }
  };

  const handleSort = () => {
    if (sortColumn) {
      onTransform('sort', { column: sortColumn, direction: sortDirection });
      setActivePanel(null);
    }
  };

  const handleCase = () => {
    if (caseColumns.length === 0 || caseColumns.includes('__ALL__')) {
      onTransform('changeCase', { caseType, columns: null });
    } else {
      onTransform('changeCase', { caseType, columns: caseColumns });
    }
    setCaseColumns([]);
    setActivePanel(null);
  };

  const handleSplit = () => {
    if (splitColumn && splitNames) {
      const names = splitNames.split(',').map(n => n.trim()).filter(n => n);
      onTransform('splitColumn', { column: splitColumn, delimiter: splitDelimiter, newColumnNames: names });
      setSplitColumn('');
      setSplitNames('');
      setActivePanel(null);
    }
  };

  const handleMerge = () => {
    if (mergeColumns.length > 0 && mergeNewName) {
      onTransform('mergeColumns', { columns: mergeColumns, newColumnName: mergeNewName, separator: mergeSeparator });
      setMergeColumns([]);
      setMergeNewName('');
      setActivePanel(null);
    }
  };

  const handleCalculate = () => {
    if (calcNewName && calcColumns.length > 0) {
      onTransform('addCalculatedColumn', { newColumnName: calcNewName, formula: calcFormula, sourceColumns: calcColumns });
      setCalcNewName('');
      setCalcColumns([]);
      setActivePanel(null);
    }
  };

  const handleDateFormat = () => {
    if (dateColumn) {
      onTransform('formatDates', { column: dateColumn, inputFormat: 'auto', outputFormat: dateFormat });
      setActivePanel(null);
    }
  };

  const handleRemoveColumn = () => {
    if (removeCol) {
      onTransform('removeColumn', { column: removeCol });
      setRemoveCol('');
      setActivePanel(null);
    }
  };

  const handleRename = () => {
    if (renameOld && renameNew) {
      onTransform('renameColumn', { oldName: renameOld, newName: renameNew });
      setRenameOld('');
      setRenameNew('');
      setActivePanel(null);
    }
  };

  const handleConvert = () => {
    if (convertColumn) {
      onTransform('convertDataType', { column: convertColumn, targetType: convertType });
      setActivePanel(null);
    }
  };

  const handleAddColumn = () => {
    if (addColName) {
      onTransform('addColumn', { columnName: addColName, defaultValue: addColValue });
      setAddColName('');
      setAddColValue('');
      setActivePanel(null);
    }
  };

  const handleFill = () => {
    if (fillColumn) {
      if (fillColumn === '__ALL__') {
        columns.forEach((col) => {
          onTransform('fillEmptyCells', { column: col, fillValue, method: fillMethod });
        });
      } else {
        onTransform('fillEmptyCells', { column: fillColumn, fillValue, method: fillMethod });
      }
      setActivePanel(null);
    }
  };

  const handleFormatTime = () => {
    if (timeColumn) {
      onTransform('formatTime', { column: timeColumn });
      setActivePanel(null);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col max-h-[calc(100vh-200px)]">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center font-heading flex-shrink-0">
        <Scissors className="w-5 h-5 mr-2 text-purple-400" />
        Transformations
      </h3>

      <div className="space-y-2 overflow-y-auto pr-2">
        <button
          onClick={() => onTransform('removeDuplicates')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Eraser className="w-4 h-4 mr-2 text-blue-400" />
          <span>Remove Duplicates</span>
        </button>

        <button
          onClick={() => onTransform('removeEmpty')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Trash2 className="w-4 h-4 mr-2 text-pink-400" />
          <span>Remove Empty Rows</span>
        </button>

        <button
          onClick={() => onTransform('trimWhitespace')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Scissors className="w-4 h-4 mr-2 text-purple-400" />
          <span>Trim Whitespace</span>
        </button>

        <button
          onClick={() => togglePanel('case')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Type className="w-4 h-4 mr-2 text-green-400" />
          <span>Change Case</span>
        </button>

        {activePanel === 'case' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={caseType}
              onChange={(e) => setCaseType(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="upper">UPPERCASE</option>
              <option value="lower">lowercase</option>
              <option value="title">Title Case</option>
            </select>
            <div className="text-xs text-gray-400 mb-1">Apply to columns:</div>
            <div className="max-h-32 overflow-y-auto space-y-1 bg-gray-800 p-2 rounded">
              <label className="flex items-center text-sm">
                <input
                  type="checkbox"
                  checked={caseColumns.includes('__ALL__')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCaseColumns(['__ALL__']);
                    } else {
                      setCaseColumns([]);
                    }
                  }}
                  className="mr-2"
                />
                <span className="text-gray-300 font-semibold">All columns</span>
              </label>
              {columns.map((col) => (
                <label key={col} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={caseColumns.includes(col) && !caseColumns.includes('__ALL__')}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setCaseColumns([...caseColumns.filter(c => c !== '__ALL__'), col]);
                      } else {
                        setCaseColumns(caseColumns.filter(c => c !== col));
                      }
                    }}
                    disabled={caseColumns.includes('__ALL__')}
                    className="mr-2"
                  />
                  <span className="text-gray-300">{col}</span>
                </label>
              ))}
            </div>
            <button
              onClick={handleCase}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium transition-all"
            >
              Apply
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('find')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <FileSearch className="w-4 h-4 mr-2 text-yellow-400" />
          <span>Find & Replace</span>
        </button>

        {activePanel === 'find' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <input
              type="text"
              placeholder="Find text..."
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Replace with..."
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleFindReplace}
              disabled={!findText}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Replace All
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('filter')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Filter className="w-4 h-4 mr-2 text-cyan-400" />
          <span>Filter Rows</span>
        </button>

        {activePanel === 'filter' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={filterColumn}
              onChange={(e) => setFilterColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={filterCondition}
              onChange={(e) => setFilterCondition(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="contains">Contains</option>
              <option value="equals">Equals</option>
              <option value="startsWith">Starts with</option>
              <option value="endsWith">Ends with</option>
              <option value="notEmpty">Not empty</option>
            </select>
            {filterCondition !== 'notEmpty' && (
              <input
                type="text"
                placeholder="Filter value..."
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            )}
            <button
              onClick={handleFilter}
              disabled={!filterColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Apply Filter
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('sort')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <SortAsc className="w-4 h-4 mr-2 text-orange-400" />
          <span>Sort Data</span>
        </button>

        {activePanel === 'sort' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={sortColumn}
              onChange={(e) => setSortColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={sortDirection}
              onChange={(e) => setSortDirection(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="asc">Ascending (A-Z)</option>
              <option value="desc">Descending (Z-A)</option>
            </select>
            <button
              onClick={handleSort}
              disabled={!sortColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Sort
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('split')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Columns className="w-4 h-4 mr-2 text-indigo-400" />
          <span>Split Column</span>
        </button>

        {activePanel === 'split' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={splitColumn}
              onChange={(e) => setSplitColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Delimiter (e.g., ,)"
              value={splitDelimiter}
              onChange={(e) => setSplitDelimiter(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="New column names (comma-separated)"
              value={splitNames}
              onChange={(e) => setSplitNames(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleSplit}
              disabled={!splitColumn || !splitNames}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Split
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('merge')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Merge className="w-4 h-4 mr-2 text-teal-400" />
          <span>Merge Columns</span>
        </button>

        {activePanel === 'merge' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <div className="text-xs text-gray-400 mb-1">Select columns to merge:</div>
            <div className="max-h-32 overflow-y-auto space-y-1 bg-gray-800 p-2 rounded">
              {columns.map((col) => (
                <label key={col} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={mergeColumns.includes(col)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setMergeColumns([...mergeColumns, col]);
                      } else {
                        setMergeColumns(mergeColumns.filter(c => c !== col));
                      }
                    }}
                    className="mr-2"
                  />
                  <span className="text-gray-300">{col}</span>
                </label>
              ))}
            </div>
            <input
              type="text"
              placeholder="New column name"
              value={mergeNewName}
              onChange={(e) => setMergeNewName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Separator (e.g., space)"
              value={mergeSeparator}
              onChange={(e) => setMergeSeparator(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleMerge}
              disabled={mergeColumns.length === 0 || !mergeNewName}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Merge
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('calculate')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Calculator className="w-4 h-4 mr-2 text-lime-400" />
          <span>Add Calculated Column</span>
        </button>

        {activePanel === 'calculate' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <input
              type="text"
              placeholder="New column name"
              value={calcNewName}
              onChange={(e) => setCalcNewName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <select
              value={calcFormula}
              onChange={(e) => setCalcFormula(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="sum">Sum</option>
              <option value="average">Average</option>
              <option value="count">Count</option>
              <option value="concatenate">Concatenate</option>
            </select>
            <div className="text-xs text-gray-400 mb-1">Select source columns:</div>
            <div className="max-h-32 overflow-y-auto space-y-1 bg-gray-800 p-2 rounded">
              {columns.map((col) => (
                <label key={col} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={calcColumns.includes(col)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setCalcColumns([...calcColumns, col]);
                      } else {
                        setCalcColumns(calcColumns.filter(c => c !== col));
                      }
                    }}
                    className="mr-2"
                  />
                  <span className="text-gray-300">{col}</span>
                </label>
              ))}
            </div>
            <button
              onClick={handleCalculate}
              disabled={!calcNewName || calcColumns.length === 0}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Add Column
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('date')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Calendar className="w-4 h-4 mr-2 text-rose-400" />
          <span>Format Dates</span>
        </button>

        {activePanel === 'date' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={dateColumn}
              onChange={(e) => setDateColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="ISO">ISO Format</option>
              <option value="Long">Long Format</option>
            </select>
            <button
              onClick={handleDateFormat}
              disabled={!dateColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Format
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('rename')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Edit3 className="w-4 h-4 mr-2 text-violet-400" />
          <span>Rename Column</span>
        </button>

        {activePanel === 'rename' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={renameOld}
              onChange={(e) => setRenameOld(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="New name"
              value={renameNew}
              onChange={(e) => setRenameNew(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleRename}
              disabled={!renameOld || !renameNew}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Rename
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('remove')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <XCircle className="w-4 h-4 mr-2 text-red-400" />
          <span>Remove Column</span>
        </button>

        {activePanel === 'remove' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={removeCol}
              onChange={(e) => setRemoveCol(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <button
              onClick={handleRemoveColumn}
              disabled={!removeCol}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Remove
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('add')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <PlusCircle className="w-4 h-4 mr-2 text-emerald-400" />
          <span>Add Column</span>
        </button>

        {activePanel === 'add' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <input
              type="text"
              placeholder="Column name"
              value={addColName}
              onChange={(e) => setAddColName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Default value (optional)"
              value={addColValue}
              onChange={(e) => setAddColValue(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleAddColumn}
              disabled={!addColName}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Add
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('convert')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Database className="w-4 h-4 mr-2 text-amber-400" />
          <span>Convert Data Type</span>
        </button>

        {activePanel === 'convert' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={convertColumn}
              onChange={(e) => setConvertColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={convertType}
              onChange={(e) => setConvertType(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="string">String (Text)</option>
              <option value="number">Number</option>
              <option value="boolean">Boolean (True/False)</option>
              <option value="date">Date</option>
            </select>
            <button
              onClick={handleConvert}
              disabled={!convertColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Convert
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('time')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Clock className="w-4 h-4 mr-2 text-blue-400" />
          <span>Format Time</span>
        </button>

        {activePanel === 'time' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={timeColumn}
              onChange={(e) => setTimeColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <div className="text-xs text-gray-400">Converts numeric time (HHMMSS) to HH:MM:SS format</div>
            <button
              onClick={handleFormatTime}
              disabled={!timeColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Format
            </button>
          </div>
        )}

        <button
          onClick={() => togglePanel('fill')}
          disabled={disabled}
          className="w-full flex items-center px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all text-sm"
        >
          <Droplet className="w-4 h-4 mr-2 text-sky-400" />
          <span>Fill Empty Cells</span>
        </button>

        {activePanel === 'fill' && (
          <div className="ml-4 p-3 bg-gray-900 rounded-lg space-y-2">
            <select
              value={fillColumn}
              onChange={(e) => setFillColumn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="">Select column...</option>
              <option value="__ALL__">All columns</option>
              {columns.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={fillMethod}
              onChange={(e) => setFillMethod(e.target.value as any)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="value">Fill with value</option>
              <option value="forward">Forward fill</option>
              <option value="backward">Backward fill</option>
            </select>
            <input
              type="text"
              placeholder="Fill value"
              value={fillValue}
              onChange={(e) => setFillValue(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleFill}
              disabled={!fillColumn}
              className="w-full px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-medium transition-all"
            >
              Fill
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
