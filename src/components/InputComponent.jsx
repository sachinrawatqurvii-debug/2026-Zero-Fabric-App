import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Papa from "papaparse";

const InputComponent = () => {
    const [employeeId, setEmployeeId] = useState("");
    const [fabricNumbers, setFabricNumbers] = useState([]);
    const [fileType, setFileType] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [fileName, setFileName] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const navigate = useNavigate();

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

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        processFile(file);
    }

    const processFile = (file) => {
        if (!file.name.endsWith('.csv')) {
            alert('Please upload a CSV file only');
            return;
        }

        setFileName(file.name);

        Papa.parse(file, {
            header: true,
            complete: function (results) {
                const numbers = results.data
                    .map(item => item["Fabric Number"])
                    .filter(item => item && item.trim() !== '')
                    .map(item => item.toString().trim());

                setFabricNumbers(numbers);
                console.log('Parsed fabric numbers:', numbers);
            },
            error: function (error) {
                console.error("Error parsing CSV:", error);
                alert("Error parsing CSV file. Please make sure it's a valid CSV format.");
            }
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (fabricNumbers.length === 0) {
            alert("Please upload a valid CSV file with fabric numbers");
            return;
        }

        if (!employeeId || !fileType) {
            alert("Please fill in all required fields");
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            navigate(`/files-creation/${fabricNumbers}/${employeeId}/${fileType}`);
            setIsSubmitting(false);
        }, 300);
    }

    const clearFile = () => {
        setFileName("");
        setFabricNumbers([]);
    }

    return (
        <div className=" bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg mx-auto">
                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="px-8 py-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Inventory File Generator</h1>
                                <p className="text-blue-200 mt-1">Generate Zero & 100 inventory files efficiently</p>
                            </div>
                            <div className="hidden sm:block p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-8">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Employee ID */}
                            <div>
                                <label htmlFor="employeeId" className="block text-sm font-semibold text-gray-900 mb-3">
                                    Employee ID
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="employeeId"
                                        type="number"
                                        className="block w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 transition-all duration-200 placeholder-gray-400"
                                        placeholder="Enter your employee ID..."
                                        onChange={(e) => setEmployeeId(e.target.value)}
                                        value={employeeId}
                                        required
                                    />
                                </div>
                            </div>

                            {/* File Upload */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-3">
                                    Fabric Numbers CSV File
                                    <span className="text-red-500 ml-1">*</span>
                                </label>

                                <div
                                    className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 backdrop-blur-sm ${isDragging
                                        ? 'border-blue-500 bg-blue-50 shadow-lg scale-[1.02]'
                                        : fileName
                                            ? 'border-green-500 bg-green-50'
                                            : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                                        }`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    onClick={() => document.getElementById('fabricNumber').click()}
                                >
                                    <input
                                        id="fabricNumber"
                                        type="file"
                                        className="hidden"
                                        accept=".csv"
                                        onChange={handleFileUpload}
                                        required
                                    />

                                    <div className="flex flex-col items-center justify-center space-y-4">
                                        <div className={`p-3 rounded-xl transition-colors duration-300 ${isDragging ? 'bg-blue-100' : fileName ? 'bg-green-100' : 'bg-gray-100'
                                            }`}>
                                            <svg className={`w-8 h-8 transition-colors duration-300 ${isDragging ? 'text-blue-600' : fileName ? 'text-green-600' : 'text-gray-400'
                                                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                        </div>

                                        <div className="space-y-2">
                                            {fileName ? (
                                                <>
                                                    <p className="text-lg font-semibold text-green-700">{fileName}</p>
                                                    <p className="text-sm text-green-600">
                                                        {fabricNumbers.length} fabric numbers detected
                                                    </p>
                                                </>
                                            ) : (
                                                <>
                                                    <p className="text-lg font-semibold text-gray-700">
                                                        Drop your CSV file here
                                                    </p>
                                                    <p className="text-gray-600">
                                                        or <span className="text-blue-600 font-semibold">click to browse</span>
                                                    </p>
                                                </>
                                            )}
                                            <p className="text-xs text-gray-400">
                                                CSV files only
                                            </p>
                                        </div>

                                        {fileName && (
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    clearFile();
                                                }}
                                                className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Download Sample */}
                                <div className="mt-4 flex justify-end">
                                    <a
                                        href="./Sample.csv"
                                        className="inline-flex items-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Download Sample CSV
                                    </a>
                                </div>
                            </div>

                            {/* File Type */}
                            <div>
                                <label htmlFor="fileType" className="block text-sm font-semibold text-gray-900 mb-3">
                                    File Type
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <select
                                        id="fileType"
                                        className="block w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 transition-all duration-200 appearance-none"
                                        onChange={(e) => setFileType(e.target.value)}
                                        value={fileType}
                                        required
                                    >
                                        <option value="">Select file type</option>
                                        <option value="Active">Active Inventory</option>
                                        <option value="Zero">Zero Inventory</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Summary Card */}
                            {(employeeId || fileName || fileType) && (
                                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                                    <h4 className="font-semibold text-gray-900 mb-3">Submission Summary</h4>
                                    <div className="space-y-2 text-sm">
                                        {employeeId && (
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Employee ID:</span>
                                                <span className="font-medium text-gray-900">{employeeId}</span>
                                            </div>
                                        )}
                                        {fileName && (
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">File:</span>
                                                <span className="font-medium text-gray-900">{fileName}</span>
                                            </div>
                                        )}
                                        {fabricNumbers.length > 0 && (
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Fabric Numbers:</span>
                                                <span className="font-medium text-blue-600">{fabricNumbers.length} detected</span>
                                            </div>
                                        )}
                                        {fileType && (
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Type:</span>
                                                <span className={`font-medium ${fileType === 'Active' ? 'text-green-600' : 'text-orange-600'
                                                    }`}>
                                                    {fileType} Inventory
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isSubmitting
                                    ? 'bg-blue-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
                                    }`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Generating File...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        Generate Inventory File
                                    </span>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Need help? Contact your system administrator
                    </p>
                </div>
            </div>
        </div>
    )
}

export default InputComponent;