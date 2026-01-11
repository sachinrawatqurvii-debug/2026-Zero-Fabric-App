import React, { useEffect, useState } from 'react'
import zeroInventoryServices from '../services/zeroInventoryServices';
import { useNavigate, useParams } from 'react-router-dom';
import generateVirtualInventoryFile from '../utils/VirtualInventoryFile';
import { userService } from '../api/users.services';
import { colorService } from '../api/colors.services';
import _ from "lodash";

const FabricNumberDetails = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fabricDetails, setFabricDetails] = useState([]);
    const { fabricNumber, empId, status } = useParams();
    const [colors, setColors] = useState([]);
    const [downloading, setDownloading] = useState(false);
    const navigate = useNavigate();

    const fetchDetails = async (fabNum) => {
        setLoading(true);
        setError(null);
        try {
            const response = await zeroInventoryServices.getFabricDetailsByFabricNumber(fabNum);
            setFabricDetails(response.data);
            console.log("Fabric details", response.data)
        } catch (error) {
            setError("Failed to fetch fabric details. Please try again later.");
            console.error("Error fetching fabric details:", error);
        } finally {
            setLoading(false);
        }
    }

    const fabricNumbers = fabricNumber.split(",");
    const fabricNumbersInNumberFromat = fabricNumbers.map((f) => Number(f));

    // Combine all fabric numbers and style numbers
    const allFabricNumbers = _.uniq(_.flatMap(fabricDetails, 'fabricNumber'));
    const allStyleNumbers = _.uniq(_.flatMap(fabricDetails, 'styleNumbers'));
    console.log(fabricDetails)

    const fetchColors = async () => {
        try {
            const response = await colorService.getColors();
            setColors(response.data)
        } catch (error) {
            setError("Failed to fetch color details. Please try again later.");
            console.error("Error fetching color details:", error);
        }
    }

    useEffect(() => {
        fetchColors();
    }, []);

    useEffect(() => {
        if (fabricNumber) {
            fetchDetails(fabricNumbersInNumberFromat);
        }
    }, []);


    const downloadCSV = async () => {
        setDownloading(true)
        try {
            // Validate critical data
            if (!fabricNumbers || fabricNumbers.length === 0 || !fabricDetails || fabricDetails.length === 0) {
                throw new Error("Required data is missing");
            }

            // Update status for all fabric IDs
            const updatePromises = fabricDetails.map(item =>
                zeroInventoryServices.updateFabricNumber(item._id, { status })
            );

            await Promise.all(updatePromises);

            // Create log entries for each fabric number
            const logPromises = fabricNumbers.map(fab => {
                // Find the fabric details for this specific fabric number
                const detailsForFab = fabricDetails.filter(detail =>
                    detail.fabricNumber === Number(fab) || detail.fabricNumber === fab
                );

                // Get all unique style numbers for this fabric
                const styleNumbersForFab = _.uniq(_.flatMap(detailsForFab, 'styleNumbers'));

                return zeroInventoryServices.addLog({
                    fabricNumber: fab,
                    styleNumbers: styleNumbersForFab,
                    status,
                    employeeId: empId
                });
            });

            // Wait for all log entries to be created
            await Promise.all(logPromises);

            // Generate CSV file with all style numbers
            const allStyleNumbers = _.uniq(_.flatMap(fabricDetails, 'styleNumbers'));
            generateVirtualInventoryFile(allStyleNumbers, status, colors);

            setTimeout(() => {
                navigate("/log");
            }, 200);

        } catch (error) {
            console.error("Failed to process download:", error);
            setError(`Download failed: ${error.message}`);
        }
        finally {
            setDownloading(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading fabric details...</p>
                </div>
            </div>
        );
    }

    if (downloading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">downloading...</p>
                </div>
            </div>
        );
    }



    if (error) {
        return (
            <div className="min-h-[90vh] bg-gray-50 flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 text-center">
                    <div className="text-red-500 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Something went wrong</h3>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => fetchDetails(fabricNumber)}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl  overflow-hidden">
                    <div className="px-6 py-5 bg-indigo-600 text-white">
                        <h2 className="text-2xl font-semibold">Fabric Details</h2>
                        <p className="text-indigo-100">Comprehensive information about fabric #{fabricNumber}</p>
                    </div>

                    <div className="p-6">
                        {fabricDetails && fabricDetails.length > 0 ? (
                            <div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h3 className="text-sm font-medium text-gray-500 mb-1">Fabric Numbers</h3>
                                        <p className="text-xl font-semibold text-gray-900">
                                            {allFabricNumbers.join(', ') || 'N/A'}
                                        </p>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h3 className="text-sm font-medium text-gray-500 mb-1">Total Style Numbers</h3>
                                        <p className="text-xl font-semibold text-gray-900">{allStyleNumbers.length || 0}</p>
                                    </div>
                                </div>

                                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                                    <button
                                        onClick={downloadCSV}
                                        className="px-4 py-2 bg-purple-400 text-white border border-gray-300 rounded-md cursor-pointer text-gray-700 hover:bg-purple-500 "
                                    >
                                        Download File
                                    </button>
                                </div>

                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                        </svg>
                                        Style Numbers
                                    </h3>

                                    {allStyleNumbers && allStyleNumbers.length > 0 ? (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                                {allStyleNumbers.map((style, index) => (
                                                    <div key={index} className="bg-white py-3 px-4 rounded-md  border border-gray-200 hover:border-indigo-300 transition-colors">
                                                        <span className="text-gray-900 font-medium">{style}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-2 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                            <span className="text-yellow-700">No style numbers found for this fabric</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-gray-600">No fabric details available</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default FabricNumberDetails;