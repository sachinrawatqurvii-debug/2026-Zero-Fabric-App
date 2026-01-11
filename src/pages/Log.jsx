import React, { useEffect, useState } from "react";
import zeroInventoryServices from "../services/zeroInventoryServices";
import { useGlobalColorContext } from "../state/ColorContextProvider";
import generateVirtualInventoryFile from "../utils/VirtualInventoryFile";
import { userService } from "../api/users.services";

const Log = () => {
    const [logLoading, setLogLoading] = useState(true);
    const [error, setError] = useState(null);
    const [logs, setLogs] = useState([]);
    const [expandedLogs, setExpandedLogs] = useState({});
    const [users, setUsers] = useState([]);
    const { loading, colors } = useGlobalColorContext();

    const fetchUsers = async () => {
        setLogLoading(true);
        try {
            const response = await userService.getUsers();
            setUsers(response.data);
        } catch (error) {
            console.log("Failed to fetching users :: error :: ", error);
            throw error;
        } finally {
            setLogLoading(false);
        }
    };

    const fetchLogs = async () => {
        setLogLoading(true);
        setError(null);
        try {
            const response = await zeroInventoryServices.getLogs();
            setLogs(response.data);
        } catch (error) {
            setError("Failed to fetch log details. Please try again later.");
            console.error("Error fetching log details:", error);
        } finally {
            logs?.length > 0 ? setLogLoading(false) : ""

        }
    };

    const toggleExpand = (index) => {
        setExpandedLogs(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    useEffect(() => {
        fetchLogs();
        fetchUsers();
    }, []);

    const handleDownloadCSV = async (id, styleNumbers, status) => {
        const confirm = window.confirm("After clicking OK, the inventory file will be downloaded and the log will be deleted.");
        if (!confirm) return;
        try {
            await zeroInventoryServices.deleteLog(id);
            generateVirtualInventoryFile(styleNumbers, status, colors);
            fetchLogs();
        } catch (error) {
            console.error("Failed to download inventory file :: error :: ", error);
        }
    };

    if (loading || logLoading) return (
        <div className="min-h-96 flex flex-col justify-center items-center">
            <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-100 border-t-blue-600 mb-4"></div>
            <span className="text-gray-600 font-medium">Loading activity logs...</span>
            <p className="text-sm text-gray-500 mt-1">Please wait while we fetch your data</p>
        </div>
    );

    if (error) return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg shadow-sm mb-6">
                <div className="flex items-start">
                    <div className="flex-shrink-0 pt-0.5">
                        <svg className="h-6 w-6 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg font-semibold text-red-800">Unable to load logs</h3>
                        <p className="text-red-700 mt-1">{error}</p>
                        <button
                            onClick={fetchLogs}
                            className="mt-3 bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Activity Log</h1>
                        <p className="text-gray-600 mt-2 max-w-2xl">
                            Track all fabric inventory changes, updates, and system activities in one place
                        </p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex items-center space-x-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            {logs.length} {logs.length === 1 ? 'Log' : 'Logs'}
                        </span>
                        <button
                            onClick={fetchLogs}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                        >
                            <svg className="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Logs List */}
            {logs.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <div className="max-w-md mx-auto">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                            <svg className="w-10 h-10 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No activity logs yet</h3>
                        <p className="text-gray-600 mb-6">
                            When you create inventory updates, they will appear here for tracking and management.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    {logs.map((log, index) => (
                        <div
                            key={log._id || index}
                            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-lg"
                        >
                            {/* Log Header - Clickable Area */}
                            <div
                                className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => toggleExpand(index)}
                            >
                                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                                    {/* Main Content */}
                                    <div className="flex-1 min-w-0">
                                        {/* Status and Metadata Row */}
                                        <div className="flex flex-wrap items-center gap-3 mb-4">
                                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${log.status === 'Active' ? 'bg-green-100 text-green-800 border border-green-200' :
                                                log.status === 'draft' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                                                    'bg-blue-100 text-blue-800 border border-blue-200'
                                                }`}>
                                                {log.status}
                                            </span>
                                            <span className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium bg-gray-100 text-gray-700 border border-gray-200">
                                                <svg className="w-4 h-4 mr-1.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                </svg>
                                                Fabric #{log.fabricNumber}
                                            </span>
                                            <span className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium bg-purple-100 text-purple-700 border border-purple-200">
                                                <svg className="w-4 h-4 mr-1.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                                </svg>
                                                {log.totalStyles} style{log.totalStyles !== 1 ? 's' : ''}
                                            </span>
                                        </div>

                                        {/* User and Timestamp Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                            <div className="space-y-2">
                                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Created By</p>
                                                <div className="flex items-center">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold mr-3">
                                                        {users.find((u) => u.id == log.employeeId)?.user_name?.split(" / ")[0]?.charAt(0) || "U"}
                                                    </div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {users.find((u) => u.id == log.employeeId)?.user_name?.split(" / ")[0] || "Unknown User"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Updated By</p>
                                                <div className="flex items-center">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold mr-3">
                                                        {users.find((u) => u.id == log.employeeId)?.user_name?.split(" / ")[0]?.charAt(0) || "U"}
                                                    </div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {users.find((u) => u.id == log.employeeId)?.user_name?.split(" / ")[0] || "Unknown User"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Created At</p>
                                                <p className="text-sm text-gray-700 font-medium">
                                                    {new Date(log.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>

                                            <div className="space-y-2">
                                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Updated At</p>
                                                <p className="text-sm text-gray-700 font-medium">
                                                    {new Date(log.updatedAt || log.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions Section */}
                                    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 items-start lg:items-end xl:items-center shrink-0">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDownloadCSV(log._id, log.styleNumbers, log.status);
                                            }}
                                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 py-2.5 px-5 rounded-lg text-sm text-white font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            Download CSV
                                        </button>

                                        <div className="flex items-center text-gray-500 cursor-pointer group">
                                            <span className="text-sm font-medium mr-2 group-hover:text-gray-700 transition-colors duration-200">
                                                {expandedLogs[index] ? 'Show Less' : 'Show More'}
                                            </span>
                                            <svg
                                                className={`h-5 w-5 transform transition-transform duration-200 group-hover:text-gray-700 ${expandedLogs[index] ? 'rotate-180' : ''
                                                    }`}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Content */}
                            {expandedLogs[index] && (
                                <div className="px-6 pb-6 border-t border-gray-100 bg-gray-50/50">
                                    <div className="pt-5">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                            <svg className="w-5 h-5 mr-2 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                            Style Numbers ({log.styleNumbers?.length || 0})
                                        </h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                                            {log.styleNumbers?.map((styleNumber, styleIndex) => (
                                                <div
                                                    key={styleIndex}
                                                    className="bg-white rounded-lg border border-gray-200 py-3 px-4 text-sm font-semibold text-gray-800 shadow-xs hover:shadow-sm transition-shadow duration-200 flex items-center justify-center text-center"
                                                >
                                                    {styleNumber}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Log;