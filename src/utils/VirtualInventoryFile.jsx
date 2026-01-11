import Papa from "papaparse";

const generateVirtualInventoryFile = (styleNumbers, status, colors) => {
    // Define sizes in the exact order you want
    const sizes = ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

    // Sort style numbers first (assuming they're strings, convert to numbers if needed)
    const sortedStyleNumbers = [...styleNumbers].sort((a, b) => {
        // Convert to numbers if possible for proper numerical sorting
        const numA = Number(a);
        const numB = Number(b);

        if (!isNaN(numA) && !isNaN(numB)) {
            return numA - numB;
        }

        // Fallback to string comparison if not numbers
        return a.localeCompare(b);
    });

    // Create data sorted by style number first, then by size
    const data = [];

    sortedStyleNumbers.forEach(styleNumber => {
        sizes.forEach(size => {
            data.push({
                "DropshipWarehouseId*": 22784,
                "Item SkuCode": `${styleNumber}-${colors.find(c => c.style_code === Number(styleNumber))?.color || "NA"}-${size}`,
                "VirtualStock": status === "Active" ? 100 : 0,
            });
        });
    });

    // Convert JSON → CSV
    const csv = Papa.unparse(data);

    // Create a Blob from the CSV string
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    // Create a temporary link and trigger download
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "BulkUpdateVirtualStock.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export default generateVirtualInventoryFile;