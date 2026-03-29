import { X, FileText, Upload, Scissors, Download, Zap } from 'lucide-react';

interface UserGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserGuide = ({ isOpen, onClose }: UserGuideProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-3">
            <Zap className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-bold text-white font-heading">Excel Export Rebel - User Guide</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-8 flex-1">
          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center font-heading">
              <FileText className="w-6 h-6 mr-2 text-blue-400" />
              What is Excel Export Rebel?
            </h3>
            <p className="text-gray-300 mb-4">
              Excel Export Rebel is a browser-based data manipulation tool that helps you import, transform, and export data
              from multiple formats without requiring Excel expertise or uploading data to servers. All processing happens
              right in your browser, ensuring your data stays private and secure.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center font-heading">
              <Upload className="w-6 h-6 mr-2 text-green-400" />
              Supported File Formats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-400 mb-2 font-heading">Import Formats</h4>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>• CSV (Comma-Separated Values)</li>
                  <li>• Excel (.xlsx, .xls)</li>
                  <li>• JSON (JavaScript Object Notation)</li>
                  <li>• TSV (Tab-Separated Values)</li>
                  <li>• XML (Extensible Markup Language)</li>
                </ul>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-400 mb-2 font-heading">Export Formats</h4>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>• CSV</li>
                  <li>• Excel (.xlsx)</li>
                  <li>• JSON</li>
                  <li>• TSV</li>
                  <li>• XML (Extensible Markup Language)</li>
                  <li>• IIF (Intuit Interchange Format)</li>
                  <li>• OFX (Open Financial Exchange)</li>
                  <li>• QBO (QuickBooks Web Connect)</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-3">
              <strong>File Size Limit:</strong> 10MB maximum per file
            </p>
            <div className="bg-green-900/30 border border-green-500/50 p-4 rounded-lg mt-4">
              <h4 className="text-md font-bold text-green-300 mb-2 font-heading">XML Import Requirements</h4>
              <p className="text-gray-300 text-sm mb-2">
                When importing XML files, the data must be structured with <code className="bg-gray-800 px-1 rounded">&lt;record&gt;</code> elements. Each record represents one row of data, and child elements become columns:
              </p>
              <pre className="bg-gray-800 p-3 rounded text-xs text-gray-300 overflow-x-auto">
{`<data>
  <record>
    <name>John Doe</name>
    <age>30</age>
    <city>New York</city>
  </record>
  <record>
    <name>Jane Smith</name>
    <age>25</age>
    <city>Los Angeles</city>
  </record>
</data>`}
              </pre>
              <p className="text-gray-400 text-xs mt-2">
                Note: This format matches the XML files exported from this tool.
              </p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 font-heading">Getting Started</h3>
            <ol className="space-y-3 text-gray-300">
              <li className="flex">
                <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 text-sm font-bold">1</span>
                <span><strong>Upload Your File:</strong> Drag and drop your file or click to browse. Supported formats include CSV, Excel, JSON, TSV, and XML.</span>
              </li>
              <li className="flex">
                <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 text-sm font-bold">2</span>
                <span><strong>Preview Your Data:</strong> Once uploaded, you'll see your data in a spreadsheet-like table. All rows are viewable by scrolling.</span>
              </li>
              <li className="flex">
                <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 text-sm font-bold">3</span>
                <span><strong>Apply Transformations:</strong> Use the transformation panel on the right to clean and modify your data.</span>
              </li>
              <li className="flex">
                <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 text-sm font-bold">4</span>
                <span><strong>Export Results:</strong> Choose your export format and download the transformed data.</span>
              </li>
            </ol>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center font-heading">
              <Scissors className="w-6 h-6 mr-2 text-purple-400" />
              Available Transformations
            </h3>

            <div className="space-y-4">
              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-400 mb-2 font-heading">Data Cleaning</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Remove Duplicates:</strong> Removes rows that are exact duplicates of each other.</li>
                  <li><strong>Remove Empty Rows:</strong> Deletes rows where all cells are empty or contain only whitespace.</li>
                  <li><strong>Trim Whitespace:</strong> Removes leading and trailing spaces from all text fields.</li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-green-400 mb-2 font-heading">Text Operations</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Change Case:</strong> Convert text to UPPERCASE, lowercase, or Title Case.</li>
                  <li><strong>Find & Replace:</strong> Search for text across all cells and replace it with new text.</li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-cyan-400 mb-2 font-heading">Row Operations</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Filter Rows:</strong> Keep only rows that match specific criteria (contains, equals, starts with, ends with, not empty).</li>
                  <li><strong>Sort Data:</strong> Sort rows by a column in ascending or descending order.</li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-indigo-400 mb-2 font-heading">Column Operations</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Split Column:</strong> Divide one column into multiple columns based on a delimiter (e.g., split "First Last" by space).</li>
                  <li><strong>Merge Columns:</strong> Combine multiple columns into one with a custom separator.</li>
                  <li><strong>Add Column:</strong> Insert a new column with an optional default value.</li>
                  <li><strong>Remove Column:</strong> Delete a column from your dataset.</li>
                  <li><strong>Rename Column:</strong> Change a column's name.</li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-lime-400 mb-2 font-heading">Calculations</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Add Calculated Column:</strong> Create a new column based on existing data:
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>- <em>Sum:</em> Add numeric values from multiple columns</li>
                      <li>- <em>Average:</em> Calculate the mean of numeric values</li>
                      <li>- <em>Count:</em> Count non-empty values</li>
                      <li>- <em>Concatenate:</em> Join text from multiple columns</li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-rose-400 mb-2 font-heading">Date & Time</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Format Dates:</strong> Convert dates to different formats:
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>- YYYY-MM-DD (2024-01-15)</li>
                      <li>- MM/DD/YYYY (01/15/2024)</li>
                      <li>- DD/MM/YYYY (15/01/2024)</li>
                      <li>- ISO Format (2024-01-15T00:00:00.000Z)</li>
                      <li>- Long Format (January 15, 2024)</li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-amber-400 mb-2 font-heading">Data Types</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Convert Data Type:</strong> Change how data is stored:
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>- <em>String:</em> Text format</li>
                      <li>- <em>Number:</em> Numeric values for calculations</li>
                      <li>- <em>Boolean:</em> True/False values</li>
                      <li>- <em>Date:</em> Date objects</li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-sky-400 mb-2 font-heading">Missing Data</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li><strong>Fill Empty Cells:</strong> Replace empty cells with values:
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>- <em>Fill with value:</em> Use a specific value for all empty cells</li>
                      <li>- <em>Forward fill:</em> Use the previous non-empty value</li>
                      <li>- <em>Backward fill:</em> Use the next non-empty value</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 font-heading">Undo/Redo</h3>
            <p className="text-gray-300 mb-2">
              Made a mistake? No problem! Use the <strong>Undo</strong> button to reverse any transformation.
              You can also use <strong>Redo</strong> to reapply a transformation you undid.
            </p>
            <p className="text-sm text-gray-400">
              Keyboard shortcuts: <kbd className="bg-gray-700 px-2 py-1 rounded text-xs">Ctrl+Z</kbd> for Undo,
              <kbd className="bg-gray-700 px-2 py-1 rounded text-xs ml-1">Ctrl+Y</kbd> for Redo
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center font-heading">
              <Download className="w-6 h-6 mr-2 text-green-400" />
              Exporting Your Data
            </h3>
            <p className="text-gray-300 mb-4">
              Once you're satisfied with your transformations, export your data in your preferred format:
            </p>
            <ol className="space-y-2 text-gray-300 text-sm">
              <li>1. Select your desired export format (CSV, Excel, JSON, or TSV)</li>
              <li>2. Choose whether to include column headers</li>
              <li>3. Click the <strong>Export</strong> button</li>
              <li>4. Your file will download automatically</li>
            </ol>
          </section>

          <section className="bg-blue-900/30 border border-blue-500/50 p-4 rounded-lg">
            <h3 className="text-lg font-bold text-blue-300 mb-2 font-heading">Privacy & Security</h3>
            <p className="text-gray-300 text-sm">
              All data processing happens entirely in your browser. Your files are never uploaded to any server,
              ensuring complete privacy and security. Your data stays on your device at all times.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 font-heading">Financial & Accounting Export Formats</h3>
            <p className="text-gray-300 mb-4">
              Excel Export Rebel supports specialized export formats for accounting and financial software:
            </p>
            <div className="space-y-3">
              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-green-400 mb-2 font-heading">XML (Extensible Markup Language)</h4>
                <p className="text-gray-300 text-sm">
                  A universal, structured data format that can be imported into many accounting systems, databases, and business applications.
                  Each row is wrapped in a <code className="bg-gray-800 px-1 rounded">&lt;record&gt;</code> tag with column names as XML elements.
                </p>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-400 mb-2 font-heading">IIF (Intuit Interchange Format)</h4>
                <p className="text-gray-300 text-sm">
                  The native import format for QuickBooks Desktop. This tab-delimited format is specifically designed for importing
                  transactions, invoices, and other financial data into QuickBooks Desktop versions. Perfect for batch importing financial records.
                </p>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-cyan-400 mb-2 font-heading">OFX (Open Financial Exchange)</h4>
                <p className="text-gray-300 text-sm">
                  An open standard for exchanging financial data between financial institutions and applications. Widely supported by banks,
                  accounting software, and personal finance apps like Quicken, QuickBooks, and Microsoft Money. Ideal for bank statements and transactions.
                </p>
              </div>

              <div className="bg-gray-900 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-400 mb-2 font-heading">QBO (QuickBooks Web Connect)</h4>
                <p className="text-gray-300 text-sm">
                  QuickBooks Online's proprietary XML-based format for importing data. Specifically designed for QuickBooks Online and
                  QuickBooks Desktop via Web Connect. Use this format for importing journal entries, transactions, and financial data
                  directly into QuickBooks.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-purple-900/30 border border-purple-500/50 p-4 rounded-lg">
            <h3 className="text-lg font-bold text-purple-300 mb-2 font-heading">Tips for Best Results</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• Always preview your data before applying transformations</li>
              <li>• Use meaningful names when adding or renaming columns</li>
              <li>• Apply transformations one at a time to maintain control</li>
              <li>• Use Undo if a transformation doesn't produce expected results</li>
              <li>• Keep files under 10MB for optimal performance</li>
              <li>• For financial formats (IIF, OFX, QBO), ensure your column names match the expected fields for your accounting software</li>
            </ul>
          </section>
        </div>

        <div className="bg-gray-900 p-4 border-t border-gray-700 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold transition-all"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};
