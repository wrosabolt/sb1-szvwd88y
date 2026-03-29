import { useCallback, useState } from 'react';
import { Upload, FileText } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export const FileUpload = ({ onFileSelect, isLoading }: FileUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onFileSelect(file);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-all ${
          isDragging
            ? 'border-pink-500 bg-pink-500/10'
            : 'border-gray-600 hover:border-blue-500 bg-gray-800/50'
        } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".csv,.xlsx,.xls,.json,.tsv,.txt,.xml"
          onChange={handleFileInput}
          disabled={isLoading}
        />

        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center"
        >
          <div className="mb-4">
            {isDragging ? (
              <FileText className="w-16 h-16 text-pink-500" />
            ) : (
              <Upload className="w-16 h-16 text-blue-400" />
            )}
          </div>

          <h3 className="text-xl font-semibold text-white mb-2 font-heading">
            {isDragging ? 'Drop your file here' : 'Upload Your Data File'}
          </h3>

          <p className="text-gray-400 mb-4">
            Drag and drop or click to browse
          </p>

          <div className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium transition-all shadow-lg hover:shadow-xl">
            Choose File
          </div>

          <p className="text-sm text-gray-500 mt-6">
            Supported formats: <span className="text-blue-400">CSV, XLSX, XLS, JSON, TSV, XML</span>
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Maximum file size: 10MB
          </p>
        </label>
      </div>
    </div>
  );
};
