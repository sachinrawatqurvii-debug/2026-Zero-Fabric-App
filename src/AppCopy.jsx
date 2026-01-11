
import { useEffect, useState } from "react";

function AppCopy() {
    const [sheetData, setSheetData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState(null);
    const [selectedStyle, setSelectedStyle] = useState(null);
    const [record, setRecord] = useState(10);
    const [view, setView] = useState("table"); // 'table' or 'detail'

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setProgress(0);

                const spreadsheetId = "1lsc3337euTlOMYCFngeBwUZp0t8HflnulA-fiCjmOTs";
                const range = `Sheet1!A1:CS${record}`;
                const apiKey = "AIzaSyDBpIAF0jhqi33DUEXR1UlUCQzwprpJE0c";
                const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?key=${apiKey}`;

                // Simulate progress for demonstration
                const interval = setInterval(() => {
                    setProgress(prev => {
                        if (prev >= 90) {
                            clearInterval(interval);
                            return prev;
                        }
                        return prev + 10;
                    });
                }, 300);

                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log(data);

                clearInterval(interval);
                setProgress(100);

                // Small delay to show 100% completion
                setTimeout(() => {
                    setSheetData(data.values || []);
                    setLoading(false);
                }, 500);

            } catch (err) {
                setError(err.message);
                setLoading(false);
                console.error("Error fetching data:", err);
            }
        };

        fetchData();
    }, [record]);

    // Function to extract style details from a row
    const getStyleDetails = (headers, row) => {
        if (!row || row.length === 0) return null;

        return {
            styleNumber: row[headers.indexOf("Style Number")] || "N/A",
            styleName: row[headers.indexOf("Style Name")] || "N/A",
            description: row[headers.indexOf("Style Description")] || "N/A",
            line: row[headers.indexOf("Line?")] || "N/A",
            patternNumber: row[headers.indexOf("Pattern Number")] || "N/A",
            sleevePattern: row[headers.indexOf("Sleeve Pattern Number")] || "N/A",
            styleType: row[headers.indexOf("Style Type")] || "N/A",
            dressType: row[headers.indexOf("Dress Type")] || "N/A",
            season: row[headers.indexOf("Season")] || "N/A",
            occasion: row[headers.indexOf("Occasion")] || "N/A",
            mainTrend: row[headers.indexOf("Main Trend")] || "N/A",
            primaryColor: row[headers.indexOf("Style Primary Color")] || "N/A",
            primaryShade: row[headers.indexOf("Primary Color Shade")] || "N/A",
            secondaryColor: row[headers.indexOf("Style Secondary Color")] || "N/A",
            prints: row[headers.indexOf("Prints")] || "N/A",
            neckStyle: row[headers.indexOf("Neck Style")] || "N/A",
            collarType: row[headers.indexOf("Collar Type")] || "N/A",
            sleeveType: row[headers.indexOf("Sleeve Type")] || "N/A",
            sleeveLength: row[headers.indexOf("Sleeve Length")] || "N/A",
            fittingType: row[headers.indexOf("Fitting Type")] || "N/A",
            hemline: row[headers.indexOf("Hemline")] || "N/A",
            dressLength: row[headers.indexOf("Dress Length")] || "N/A",
            transparency: row[headers.indexOf("Transparency")] || "N/A",
            lining: row[headers.indexOf("Lining")] || "N/A",
            closure: row[headers.indexOf("Closure")] || "N/A",
            washCare: row[headers.indexOf("Wash Care")] || "N/A",
            organic: row[headers.indexOf("Organic/Sustainable?")] || "No",
            bust: row[headers.indexOf("Bust (Inches) - XS")] || "N/A",
            chest: row[headers.indexOf("Chest (inches) - XS")] || "N/A",
            frontLength: row[headers.indexOf("Front Length (inches) - XS")] || "N/A",
            hips: row[headers.indexOf("Hips (inches)")] || "N/A",
            waist: row[headers.indexOf("Waist (inches) - XS")] || "N/A",
            acrossShoulder: row[headers.indexOf("Across Shoulder (inches) - XS")] || "N/A",
            sleeveLengthInch: row[headers.indexOf("Sleeve Length (inches) - XS")] || "N/A",
            fabricType: row[headers.indexOf("Fabric Type")] || "N/A",
            fabric1Name: row[headers.indexOf("Fabric 1 Name")] || "N/A",
            fabric1Qty: row[headers.indexOf("Fabric 1 Quantity (in meter)")] || "N/A",
            fabric1Rate: row[headers.indexOf("Fabric 1 Rate (Rs per meter)")] || "N/A",
            fabric2Name: row[headers.indexOf("Fabric 2 Name")] || "N/A",
            fabric2Qty: row[headers.indexOf("Fabric 2 Quantity (in meter)")] || "N/A",
            fabric2Rate: row[headers.indexOf("Fabric 2 Rate (Rs per meter)")] || "N/A",
            fabric3Name: row[headers.indexOf("Fabric 3 Name")] || "N/A",
            fabric3Qty: row[headers.indexOf("Fabric 3 Quantity (in meter)")] || "N/A",
            fabric3Rate: row[headers.indexOf("Fabric 3 Rate (Rs per meter)")] || "N/A",
            accessory1Type: row[headers.indexOf("Accessory 1 Type")] || "N/A",
            accessory1Qty: row[headers.indexOf("Accessory 1 Quantity")] || "N/A",
            accessory1Rate: row[headers.indexOf("Accessory 1 Rate")] || "N/A",
            accessory2Type: row[headers.indexOf("Accessory 2 Type")] || "N/A",
            accessory2Qty: row[headers.indexOf("Accessory 2 Quantity")] || "N/A",
            accessory2Rate: row[headers.indexOf("Accessory 2 Rate")] || "N/A",
            accessory3Type: row[headers.indexOf("Accessory 3 Type")] || "N/A",
            accessory3Qty: row[headers.indexOf("Accessory 3 Quantity")] || "N/A",
            accessory3Rate: row[headers.indexOf("Accessory 3 Rate")] || "N/A",
            dyeingCost: row[headers.indexOf("Dyeing Cost")] || "N/A",
            laborHours: row[headers.indexOf("Labor (hours)")] || "N/A",
            fabricCost: row[headers.indexOf("Fabric Cost")] || "N/A",
            accessoryCost: row[headers.indexOf("Accessory Cost")] || "N/A",
            laborCost: row[headers.indexOf("Labor Cost")] || "N/A",
            packingCost: row[headers.indexOf("Packing Cost")] || "N/A",
            totalCostINR: row[headers.indexOf("Total Cost (INR)")] || "N/A",
            totalCostUSD: row[headers.indexOf("Total Cost (USD)")] || "N/A",
            mrp: row[headers.indexOf("MRP")] || "N/A",
            msrp: row[headers.indexOf("MSRP (USD)")] || "N/A",
            discountPercent: row[headers.indexOf("Discount (%)")] || "N/A",
            discountAmount: row[headers.indexOf("Discount Rupees")] || "N/A",
            targetSP: row[headers.indexOf("Target SP (INR)")] || "N/A",
            firstDiscountPrice: row[headers.indexOf("1st Discounted Price")] || "N/A",
            firstDiscountAmount: row[headers.indexOf("1st Discount (Rs)")] || "N/A",
            secondDiscountPrice: row[headers.indexOf("2nd Discounted Price")] || "N/A",
            secondDiscountAmount: row[headers.indexOf("2nd Discount (Rs)")] || "N/A",
            clearancePrice: row[headers.indexOf("Clearance Price")] || "N/A",
            clearanceDiscount: row[headers.indexOf("Clerance Discount (Rs)")] || "N/A",
            outletPrice: row[headers.indexOf("Outlet Price")] || "N/A",
            exactInventory: row[headers.indexOf("Exact Inventory")] || "N/A",
            premiumStyle: row[headers.indexOf("Premium Style?")] || "No",
            inactive: row[headers.indexOf("Inactive")] || "No",
            checked: row[headers.indexOf("Checked")] || "No",
            email: row[headers.indexOf("Email Address")] || "N/A",
            imageLink: row[headers.indexOf("Style Sketch/Image Link")] || ""
        };
    };

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full">
                    <div className="text-red-500 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-xl font-semibold mb-2">Error Loading Data</h2>
                        <p className="text-gray-600">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                        <div
                            className="bg-blue-500 h-2.5 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-gray-600 font-medium text-center">Loading fashion data... {progress}%</p>
                    <p className="text-sm text-gray-500 mt-2 text-center">Fetching styles from Google Sheets</p>
                </div>
            </div>
        );
    }

    if (view === "detail" && selectedStyle) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <button
                        onClick={() => setView("table")}
                        className="mb-4 flex items-center text-blue-500 hover:text-blue-700"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        Back to all styles
                    </button>

                    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
                        <div className="p-6 border-b border-gray-200">
                            <h1 className="text-2xl font-bold text-gray-800">{selectedStyle.styleName}</h1>
                            <p className="text-gray-600 mt-1">Style #: {selectedStyle.styleNumber} | Type: {selectedStyle.styleType} | Checked: {selectedStyle.checked}</p>
                        </div>

                        <div className="p-6 border-b border-gray-200 flex flex-wrap gap-6">
                            <div className="w-full md:w-64">
                                {selectedStyle.imageLink ? (
                                    <img
                                        src={selectedStyle.imageLink}
                                        alt={selectedStyle.styleName}
                                        className="w-full h-64 object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                )}
                                <div className="mt-4 flex space-x-2">
                                    <button className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm">Hide Details</button>
                                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm">View Product Image</button>
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Style Number</p>
                                        <p className="font-medium">{selectedStyle.styleNumber}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Style Name</p>
                                        <p className="font-medium">{selectedStyle.styleName}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Description</p>
                                        <p className="font-medium">{selectedStyle.description}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Line</p>
                                        <p className="font-medium">{selectedStyle.line}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Pattern Number</p>
                                        <p className="font-medium">{selectedStyle.patternNumber}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Sleeve Pattern</p>
                                        <p className="font-medium">{selectedStyle.sleevePattern}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Style Type</p>
                                        <p className="font-medium">{selectedStyle.styleType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Dress Type</p>
                                        <p className="font-medium">{selectedStyle.dressType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Season</p>
                                        <p className="font-medium">{selectedStyle.season}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Occasion</p>
                                        <p className="font-medium">{selectedStyle.occasion}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Main Trend</p>
                                        <p className="font-medium">{selectedStyle.mainTrend}</p>
                                    </div>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Design Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Primary Color</p>
                                        <p className="font-medium">{selectedStyle.primaryColor}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Primary Shade</p>
                                        <p className="font-medium">{selectedStyle.primaryShade}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Secondary Color</p>
                                        <p className="font-medium">{selectedStyle.secondaryColor}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Prints</p>
                                        <p className="font-medium">{selectedStyle.prints}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Neck Style</p>
                                        <p className="font-medium">{selectedStyle.neckStyle}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Collar Type</p>
                                        <p className="font-medium">{selectedStyle.collarType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Sleeve Type</p>
                                        <p className="font-medium">{selectedStyle.sleeveType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Sleeve Length</p>
                                        <p className="font-medium">{selectedStyle.sleeveLength}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Fitting Type</p>
                                        <p className="font-medium">{selectedStyle.fittingType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Hemline</p>
                                        <p className="font-medium">{selectedStyle.hemline}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Dress Length</p>
                                        <p className="font-medium">{selectedStyle.dressLength}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Transparency</p>
                                        <p className="font-medium">{selectedStyle.transparency}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Lining</p>
                                        <p className="font-medium">{selectedStyle.lining}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Closure</p>
                                        <p className="font-medium">{selectedStyle.closure}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Wash Care</p>
                                        <p className="font-medium">{selectedStyle.washCare}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Organic/Sustainable</p>
                                        <p className="font-medium">{selectedStyle.organic}</p>
                                    </div>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Measurements (XS)</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Bust</p>
                                        <p className="font-medium">{selectedStyle.bust}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Chest</p>
                                        <p className="font-medium">{selectedStyle.chest}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Front Length</p>
                                        <p className="font-medium">{selectedStyle.frontLength}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Hips</p>
                                        <p className="font-medium">{selectedStyle.hips}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Waist</p>
                                        <p className="font-medium">{selectedStyle.waist}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Across Shoulder</p>
                                        <p className="font-medium">{selectedStyle.acrossShoulder}"</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Sleeve Length</p>
                                        <p className="font-medium">{selectedStyle.sleeveLengthInch}"</p>
                                    </div>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Materials</h2>
                                <div className="mb-4">
                                    <p className="text-sm text-gray-500">Fabric Type</p>
                                    <p className="font-medium">{selectedStyle.fabricType}</p>
                                </div>

                                <h3 className="font-medium mb-2">Fabrics</h3>
                                <div className="space-y-2">
                                    {selectedStyle.fabric1Name !== "N/A" && (
                                        <p>{selectedStyle.fabric1Name} ({selectedStyle.fabric1Qty}) {selectedStyle.fabric1Qty && selectedStyle.fabric1Rate && `@ ₹${selectedStyle.fabric1Rate}`}</p>
                                    )}
                                    {selectedStyle.fabric2Name !== "N/A" && (
                                        <p>{selectedStyle.fabric2Name} ({selectedStyle.fabric2Qty}) {selectedStyle.fabric2Qty && selectedStyle.fabric2Rate && `@ ₹${selectedStyle.fabric2Rate}`}</p>
                                    )}
                                    {selectedStyle.fabric3Name !== "N/A" && (
                                        <p>{selectedStyle.fabric3Name} ({selectedStyle.fabric3Qty}) {selectedStyle.fabric3Qty && selectedStyle.fabric3Rate && `@ ₹${selectedStyle.fabric3Rate}`}</p>
                                    )}
                                </div>

                                <h3 className="font-medium mt-4 mb-2">Accessories</h3>
                                <div className="space-y-2">
                                    {selectedStyle.accessory1Type !== "N/A" && (
                                        <p>{selectedStyle.accessory1Type} ({selectedStyle.accessory1Qty}) {selectedStyle.accessory1Qty && selectedStyle.accessory1Rate && `@ ₹${selectedStyle.accessory1Rate}`}</p>
                                    )}
                                    {selectedStyle.accessory2Type !== "N/A" && (
                                        <p>{selectedStyle.accessory2Type} ({selectedStyle.accessory2Qty}) {selectedStyle.accessory2Qty && selectedStyle.accessory2Rate && `@ ₹${selectedStyle.accessory2Rate}`}</p>
                                    )}
                                    {selectedStyle.accessory3Type !== "N/A" && (
                                        <p>{selectedStyle.accessory3Type} ({selectedStyle.accessory3Qty}) {selectedStyle.accessory3Qty && selectedStyle.accessory3Rate && `@ ₹${selectedStyle.accessory3Rate}`}</p>
                                    )}
                                </div>

                                <div className="mt-4">
                                    <p className="text-sm text-gray-500">Dyeing Cost</p>
                                    <p className="font-medium">{selectedStyle.dyeingCost}</p>
                                </div>

                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">Labor Hours</p>
                                    <p className="font-medium">{selectedStyle.laborHours}</p>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Pricing</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Fabric Cost</p>
                                        <p className="font-medium">{selectedStyle.fabricCost}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Accessory Cost</p>
                                        <p className="font-medium">{selectedStyle.accessoryCost}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Labor Cost</p>
                                        <p className="font-medium">{selectedStyle.laborCost}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Dyeing Cost</p>
                                        <p className="font-medium">{selectedStyle.dyeingCost}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Packing Cost</p>
                                        <p className="font-medium">{selectedStyle.packingCost}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Total Cost (INR)</p>
                                        <p className="font-medium">{selectedStyle.totalCostINR}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Total Cost (USD)</p>
                                        <p className="font-medium">{selectedStyle.totalCostUSD}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">MRP</p>
                                        <p className="font-medium">{selectedStyle.mrp}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">MSRP (USD)</p>
                                        <p className="font-medium">{selectedStyle.msrp}</p>
                                    </div>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Discounts</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Discount %</p>
                                        <p className="font-medium">{selectedStyle.discountPercent}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Discount Amount</p>
                                        <p className="font-medium">{selectedStyle.discountAmount}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Target SPI</p>
                                        <p className="font-medium">{selectedStyle.targetSP}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">First Discount Price</p>
                                        <p className="font-medium">{selectedStyle.firstDiscountPrice}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">First Discount Amount</p>
                                        <p className="font-medium">{selectedStyle.firstDiscountAmount}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Second Discount Price</p>
                                        <p className="font-medium">{selectedStyle.secondDiscountPrice}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Second Discount Amount</p>
                                        <p className="font-medium">{selectedStyle.secondDiscountAmount}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Clearance Price</p>
                                        <p className="font-medium">{selectedStyle.clearancePrice}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Clearance Discount</p>
                                        <p className="font-medium">{selectedStyle.clearanceDiscount}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Outlet Price</p>
                                        <p className="font-medium">{selectedStyle.outletPrice}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Discount Percentage</p>
                                        <p className="font-medium">{selectedStyle.discountPercent}</p>
                                    </div>
                                </div>

                                <h2 className="text-lg font-semibold mt-6 mb-4">Inventory</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Exact Inventory</p>
                                        <p className="font-medium">{selectedStyle.exactInventory}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Premium Style</p>
                                        <p className="font-medium">{selectedStyle.premiumStyle}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Inactive</p>
                                        <p className="font-medium">{selectedStyle.inactive}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Checked</p>
                                        <p className="font-medium">{selectedStyle.checked}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-medium">{selectedStyle.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
                    <div className="p-6 border-b border-gray-200">
                        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Fashion Style Database
                        </h1>
                        <input type="number"
                            value={record}
                            onChange={(e) => setRecord(e.target.value)}
                            className="border border-blue-200  py-2 px-4 rounded-md"
                            placeholder="Enter how many records you want to show" />
                        <p className="text-gray-600 mt-1">{sheetData.length > 0 ? sheetData.length - 1 : 0} styles loaded</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    {sheetData.length > 0 &&
                                        sheetData[0].slice(0, 6).map((header, index) => (
                                            <th
                                                key={index}
                                                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                                            >
                                                {header}
                                            </th>
                                        ))
                                    }
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {sheetData.slice(1).map((row, i) => (
                                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        {row.slice(0, 6).map((cell, j) => (
                                            <td key={j} className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">
                                                {cell}
                                            </td>
                                        ))}
                                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => {
                                                    setSelectedStyle(getStyleDetails(sheetData[0], row));
                                                    setView("detail");
                                                }}
                                                className="text-blue-500 hover:text-blue-700"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AppCopy;