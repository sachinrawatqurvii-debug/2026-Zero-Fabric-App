import React, { useEffect, useState, useMemo } from 'react';
import zeroInventoryServices from '../services/zeroInventoryServices';

const FabricNumbers = () => {
    const [selectedRow, setSelectedRow] = useState(null);
    const [fabricData, setFabricData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [isLoading, setIsLoading] = useState(true);
    const [exportStatus, setExportStatus] = useState('all');

    const fetchFabricNumbers = async () => {
        try {
            setIsLoading(true);
            const response = await zeroInventoryServices.getFabricNumberList();
            setFabricData(response.data.data);
        } catch (error) {
            console.error("Failed to fetch fabric numbers:", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchFabricNumbers();
    }, []);

    const handleRowClick = (id) => {
        setSelectedRow(selectedRow === id ? null : id);
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const filteredAndSortedData = useMemo(() => {
        let filteredData = fabricData;

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filteredData = fabricData.filter(fabric =>
                fabric.fabricNumber.toString().toLowerCase().includes(term) ||
                fabric.status.toLowerCase().includes(term) ||
                fabric.styleNumbers.some(style => style.toString().toLowerCase().includes(term))
            );
        }

        if (sortConfig.key) {
            filteredData = [...filteredData].sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }

        return filteredData;
    }, [fabricData, searchTerm, sortConfig]);

    const SortIcon = ({ columnKey }) => {
        if (sortConfig.key !== columnKey) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 opacity-40" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            );
        }

        return sortConfig.direction === 'ascending' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
        );
    };

    const exportToCSV = () => {
        let dataToExport = [];
        if (exportStatus === 'all') {
            dataToExport = fabricData;
        } else {
            dataToExport = fabricData.filter(fabric =>
                fabric.status.toLowerCase().trim() === exportStatus.toLowerCase()
            );
        }

        if (dataToExport.length === 0) {
            alert('No data to export with the selected status filter.');
            return;
        }

        const headers = ['Fabric Number', 'Fabric Name', 'Style Numbers', 'Status'];
        const csvContent = [
            headers.join(','),
            ...dataToExport.map(fabric => [
                fabric.fabricNumber,
                fabric.fabric_Name || "",
                `"${fabric.styleNumbers.join(', ')}"`,
                fabric.status
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `fabric-inventory-${exportStatus}-${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                {/* Header Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="px-8 py-6 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Fabric Numbers</h1>
                                <p className="text-blue-200 mt-1">Manage and track all fabric numbers and their associated styles</p>
                            </div>
                            <button
                                className="mt-4 sm:mt-0 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center transition-all duration-200 backdrop-blur-sm"
                                onClick={fetchFabricNumbers}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    {/* Toolbar */}
                    <div className="px-8 py-6 border-b border-gray-200">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
                            {/* Search */}
                            <div className="relative w-full lg:w-96">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search fabric numbers, styles, or status..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                    className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 transition-colors duration-200"
                                />
                            </div>

                            {/* Export Controls */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                                <div className="flex items-center space-x-3 bg-gray-50 rounded-lg px-4 py-2">
                                    <span className="text-sm font-medium text-gray-700">Export:</span>
                                    <select
                                        value={exportStatus}
                                        onChange={(e) => setExportStatus(e.target.value)}
                                        className="text-sm border-0 bg-transparent focus:ring-0 text-gray-700 font-medium"
                                    >
                                        <option value="all">All Fabrics</option>
                                        <option value="active">Active</option>
                                        <option value="zero">Zero</option>
                                    </select>
                                </div>
                                <button
                                    onClick={exportToCSV}
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl text-sm font-medium flex items-center transition-all duration-200 shadow-sm hover:shadow-md"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    Export CSV
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="px-8 py-4 bg-blue-50 border-b border-blue-100">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-blue-800">
                                    {filteredAndSortedData.length} {filteredAndSortedData.length === 1 ? 'fabric' : 'fabrics'} found
                                </span>
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        Clear
                                    </button>
                                )}
                            </div>
                            <div className="text-sm text-blue-600 font-medium">
                                Total: {fabricData.length} fabrics
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    {isLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="text-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                                <p className="mt-4 text-gray-600 font-medium">Loading fabric data...</p>
                            </div>
                        </div>
                    ) : (
                        <div className="overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        <th
                                            className="py-4 px-8 text-left font-semibold text-gray-700 uppercase tracking-wider text-xs cursor-pointer group"
                                            onClick={() => handleSort('fabricNumber')}
                                        >
                                            <div className="flex items-center">
                                                Fabric Number
                                                <SortIcon columnKey="fabricNumber" />
                                            </div>
                                        </th>
                                        <th className="py-4 px-8 text-left font-semibold text-gray-700 uppercase tracking-wider text-xs">
                                            Associated Styles
                                        </th>
                                        <th className="py-4 px-8 text-left font-semibold text-gray-700 uppercase tracking-wider text-xs">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredAndSortedData.length > 0 ? (
                                        filteredAndSortedData.map((fabric) => (
                                            <tr
                                                key={fabric._id}
                                                className={`transition-all duration-200 ${selectedRow === fabric._id
                                                    ? 'bg-blue-50 border-l-4 border-l-blue-500'
                                                    : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                                                    } cursor-pointer`}
                                                onClick={() => handleRowClick(fabric._id)}
                                            >
                                                <td className="py-5 px-8">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="flex-shrink-0">
                                                            <div className="h-12  w-12 bg-gradient-to-br px-8 from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                                                                <span className="text-white font-bold text-sm">#{fabric.fabricNumber}</span>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="text-base font-semibold text-gray-900">Fabric #{fabric.fabricNumber}</div>
                                                            <div className="text-base font-medium text-blue-500">{fabric?.fabric_Name}</div>
                                                            <div className="text-sm text-gray-500 mt-1">
                                                                {fabric.styleNumbers.length} associated style{fabric.styleNumbers.length !== 1 ? 's' : ''}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-5 px-8">
                                                    <div className="flex flex-wrap gap-2 max-w-md">
                                                        {fabric.styleNumbers.slice(0, 4).map((style, index) => (
                                                            <span
                                                                key={index}
                                                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200"
                                                            >
                                                                {style}
                                                            </span>
                                                        ))}
                                                        {fabric.styleNumbers.length > 4 && (
                                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                                                                +{fabric.styleNumbers.length - 4} more
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="py-5 px-8">
                                                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${fabric.status.toLowerCase().trim() === "active"
                                                        ? "bg-green-100 text-green-800 border border-green-200"
                                                        : "bg-gray-100 text-gray-800 border border-gray-200"
                                                        }`}>
                                                        {fabric.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="py-16 text-center">
                                                <div className="flex flex-col items-center justify-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <h3 className="text-lg font-medium text-gray-900 mb-2">No fabrics found</h3>
                                                    <p className="text-gray-500 max-w-sm">
                                                        {searchTerm
                                                            ? `No fabrics matching "${searchTerm}" were found. Try adjusting your search terms.`
                                                            : 'No fabric data is currently available.'}
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="px-8 py-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
                            <div className="text-sm text-gray-600">
                                Showing <span className="font-semibold text-gray-900">{filteredAndSortedData.length}</span> of{' '}
                                <span className="font-semibold text-gray-900">{fabricData.length}</span> fabrics
                            </div>
                            <div className="flex space-x-2">
                                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors duration-200 shadow-xs" disabled>
                                    Previous
                                </button>
                                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 shadow-xs">
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FabricNumbers;