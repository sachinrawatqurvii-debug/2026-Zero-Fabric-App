import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import zeroInventoryServices from '../services/zeroInventoryServices';

const UploadFabricNumbers = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [error, setError] = useState('');
    const [data, setData] = useState([]);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = (file) => {
        const validTypes = [
            "text/csv",
            "application/vnd.ms-excel",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ];

        if (
            !validTypes.some((type) => file.type.includes(type)) &&
            !file.name.endsWith(".csv")
        ) {
            setError("Please upload a CSV or Excel file only");
            return;
        }

        setFileName(file.name);
        setError("");

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: "array" });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                if (jsonData.length < 2) {
                    setError("CSV/Excel file does not contain enough data");
                    return;
                }

                const headers = jsonData[0];
                const rows = jsonData.slice(1);

                if (!headers[0] || !headers[0].toString().toLowerCase().includes("fabric")) {
                    setError('First column must contain the word "Fabric" (e.g., "Fabric #" or "Fabric Number")');
                    return;
                }

                const processedData = rows
                    .map((row) => {
                        const fabric_Name = row[0];
                        const fabricNumberRaw = row[1];
                        const fabricNumber = fabricNumberRaw !== undefined && fabricNumberRaw !== null
                            ? String(fabricNumberRaw).trim()
                            : "";

                        const styleCells = row.slice(2);
                        const styleNumbers = styleCells.flatMap((cell) => {
                            if (cell === undefined || cell === null) return [];
                            if (typeof cell === "string") {
                                return cell
                                    .split(/[,;|\n\/]+/)
                                    .map((s) => s.trim())
                                    .filter((s) => s !== "");
                            }
                            return [String(cell).trim()];
                        })
                            .filter(Boolean);

                        const deduped = Array.from(new Set(styleNumbers));

                        return { fabric_Name, fabricNumber, styleNumbers: deduped };
                    })
                    .filter(
                        (item) => item.fabricNumber !== "" && Array.isArray(item.styleNumbers) && item.styleNumbers.length > 0
                    );

                setData(processedData);
            } catch (err) {
                setError("Error processing file: " + (err.message || err));
                console.error(err);
            }
        };

        reader.onerror = () => {
            setError("Error reading file");
        };

        reader.readAsArrayBuffer(file);
    };

    const handleClickUpload = () => {
        fileInputRef.current?.click();
    };

    const uploadData = async () => {
        if (data.length === 0) {
            setError('No valid data to upload');
            return;
        }

        setIsUploading(true);
        setError('');

        try {
            const response = await zeroInventoryServices.addFabricNumbers(data);

            if (!response.ok) {
                throw new Error(`Server returned ${response.status}`);
            }

            const result = await response.json();
            console.log('Upload successful:', result);
            setUploadSuccess(true);
            setTimeout(() => setUploadSuccess(false), 3000);
            setData([]);
            setFileName('');
            return result;
        } catch (err) {
            setError('Failed to upload data: ' + err.message);
            console.error('Upload error:', err);
        } finally {
            setIsUploading(false);
        }
    };

    const clearSelection = () => {
        setData([]);
        setFileName('');
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="px-8 py-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Upload Fabric Data</h1>
                                <p className="text-blue-200 mt-1">Bulk upload fabric numbers and their associated styles</p>
                            </div>
                            <div className="hidden sm:block p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-8">
                        {/* Instructions Section */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">File Requirements</h3>
                                <a
                                    href="/Fabric_Number_Sample.csv"
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                                >
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Download Sample
                                </a>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mb-6">
                                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                                    <div className="flex items-center mb-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-blue-900">Format</span>
                                    </div>
                                    <p className="text-xs text-blue-700">CSV, XLS, XLSX</p>
                                </div>

                                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                                    <div className="flex items-center mb-2">
                                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-green-900">Structure</span>
                                    </div>
                                    <p className="text-xs text-green-700">Fabric #, Style Numbers</p>
                                </div>

                                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                                    <div className="flex items-center mb-2">
                                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                                            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-purple-900">Size Limit</span>
                                    </div>
                                    <p className="text-xs text-purple-700">Max 10MB</p>
                                </div>
                            </div>
                        </div>

                        {/* Upload Zone */}
                        <div
                            className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 backdrop-blur-sm ${isDragging
                                    ? 'border-blue-500 bg-blue-50 shadow-lg scale-[1.02]'
                                    : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                                }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={handleClickUpload}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept=".csv,.xlsx,.xls"
                            />

                            <div className="flex flex-col items-center justify-center space-y-6">
                                <div className={`p-4 rounded-2xl transition-colors duration-300 ${isDragging ? 'bg-blue-100' : 'bg-gray-100'
                                    }`}>
                                    <svg className={`w-12 h-12 transition-colors duration-300 ${isDragging ? 'text-blue-600' : 'text-gray-400'
                                        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                    </svg>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-xl font-semibold text-gray-900">
                                        {fileName ? (
                                            <span className="text-blue-600">{fileName}</span>
                                        ) : (
                                            'Drop your file here'
                                        )}
                                    </p>
                                    <p className="text-gray-600">
                                        or{' '}
                                        <span className="text-blue-600 font-semibold">click to browse</span>
                                    </p>
                                    <p className="text-sm text-gray-400 mt-2">
                                        Supports CSV, XLS, XLSX files up to 10MB
                                    </p>
                                </div>

                                {fileName && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            clearSelection();
                                        }}
                                        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Status Messages */}
                        {error && (
                            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3">
                                <div className="flex-shrink-0 w-5 h-5 mt-0.5">
                                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <p className="text-red-800 font-medium">Upload Error</p>
                                    <p className="text-red-700 text-sm mt-1">{error}</p>
                                </div>
                            </div>
                        )}

                        {isUploading && (
                            <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-xl text-center">
                                <div className="flex items-center justify-center space-x-3">
                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                    <div>
                                        <p className="text-blue-800 font-medium">Uploading Data</p>
                                        <p className="text-blue-700 text-sm">Processing {data.length} fabric records...</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {uploadSuccess && (
                            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center space-x-3">
                                <div className="flex-shrink-0 w-5 h-5">
                                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-green-800 font-medium">Upload Successful!</p>
                                    <p className="text-green-700 text-sm">Your fabric data has been uploaded to the database.</p>
                                </div>
                            </div>
                        )}

                        {/* Data Preview */}
                        {data.length > 0 && !isUploading && !uploadSuccess && (
                            <div className="mt-8">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Data Preview <span className="text-blue-600">({data.length} records)</span>
                                    </h3>
                                    <button
                                        onClick={clearSelection}
                                        className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        <span>Clear</span>
                                    </button>
                                </div>

                                <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                    <div className="max-h-80 overflow-y-auto">
                                        <table className="w-full">
                                            <thead className="bg-gray-100 sticky top-0">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Fabric Number</th>
                                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Style Numbers</th>
                                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Count</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {data.map((item, index) => (
                                                    <tr key={index} className="hover:bg-gray-50 transition-colors duration-150">
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex items-center space-x-2">
                                                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                                    <span className="text-blue-700 font-bold text-sm">#</span>
                                                                </div>
                                                                <span className="font-medium text-gray-900">{item.fabricNumber}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex flex-wrap gap-1">
                                                                {item.styleNumbers.slice(0, 3).map((style, styleIndex) => (
                                                                    <span
                                                                        key={styleIndex}
                                                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                                                                    >
                                                                        {style}
                                                                    </span>
                                                                ))}
                                                                {item.styleNumbers.length > 3 && (
                                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                                                        +{item.styleNumbers.length - 3} more
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                                {item.styleNumbers.length} styles
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-center">
                                    <button
                                        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        onClick={uploadData}
                                        disabled={isUploading}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                            <span>Upload {data.length} Fabric Records</span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadFabricNumbers;