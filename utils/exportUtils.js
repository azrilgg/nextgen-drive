// Export utilities for admin dashboard
// Supports PDF, Excel (CSV), and JSON exports

// Generate CSV content
export function generateCSV(data, columns) {
    const headers = columns.map(col => col.label).join(',');
    const rows = data.map(item =>
        columns.map(col => {
            let value = col.accessor ? col.accessor(item) : item[col.key];
            // Escape commas and quotes in values
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                value = `"${value.replace(/"/g, '""')}"`;
            }
            return value ?? '';
        }).join(',')
    );
    return [headers, ...rows].join('\n');
}

// Download file utility
export function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Export as CSV (Excel compatible)
export function exportToCSV(data, columns, filename = 'export') {
    const csv = generateCSV(data, columns);
    // Add BOM for Excel UTF-8 compatibility
    const bom = '\uFEFF';
    downloadFile(bom + csv, `${filename}_${formatDate()}.csv`, 'text/csv;charset=utf-8');
}

// Export as JSON
export function exportToJSON(data, filename = 'export') {
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, `${filename}_${formatDate()}.json`, 'application/json');
}

// Generate PDF content (HTML-based for simplicity)
export function exportToPDF(data, columns, title = 'Report', filename = 'report') {
    // Create printable HTML content
    const tableRows = data.map(item => `
        <tr>
            ${columns.map(col => {
        const value = col.accessor ? col.accessor(item) : item[col.key];
        return `<td style="border: 1px solid #ddd; padding: 8px;">${value ?? ''}</td>`;
    }).join('')}
        </tr>
    `).join('');

    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${title}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #1e3a5f; margin-bottom: 10px; }
                .meta { color: #666; margin-bottom: 20px; font-size: 14px; }
                table { border-collapse: collapse; width: 100%; margin-top: 20px; }
                th { background-color: #2563eb; color: white; padding: 12px 8px; text-align: left; }
                td { border: 1px solid #ddd; padding: 8px; }
                tr:nth-child(even) { background-color: #f9f9f9; }
                .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
                @media print {
                    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                }
            </style>
        </head>
        <body>
            <h1>${title}</h1>
            <div class="meta">
                <p>Generated: ${new Date().toLocaleString()}</p>
                <p>Total Records: ${data.length}</p>
            </div>
            <table>
                <thead>
                    <tr>
                        ${columns.map(col => `<th>${col.label}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
            <div class="footer">
                <p>NextGen Drive Admin Dashboard - Confidential Report</p>
            </div>
        </body>
        </html>
    `;

    // Open in new window and trigger print
    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
}

// Format date for filename
function formatDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

// Predefined column configurations for different data types
export const columnConfigs = {
    users: [
        { key: 'id', label: 'User ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'status', label: 'Status', accessor: (item) => item.status || 'Active' },
        { key: 'joinedDate', label: 'Join Date', accessor: (item) => new Date(item.joinedDate).toLocaleDateString() },
    ],
    bookings: [
        { key: 'id', label: 'Booking ID' },
        { key: 'user', label: 'Customer' },
        { key: 'car', label: 'Vehicle' },
        { key: 'dates', label: 'Rental Period' },
        { key: 'status', label: 'Status' },
        { key: 'total', label: 'Total Amount' },
        { key: 'createdAt', label: 'Created', accessor: (item) => item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A' },
    ],
    fleet: [
        { key: 'id', label: 'Vehicle ID' },
        { key: 'name', label: 'Name' },
        { key: 'type', label: 'Type' },
        { key: 'fuel', label: 'Fuel Type' },
        { key: 'price', label: 'Price/Day', accessor: (item) => `$${item.price}` },
        { key: 'available', label: 'Status', accessor: (item) => item.available ? 'Available' : 'Rented' },
        { key: 'rating', label: 'Rating' },
    ],
    analytics: [
        { key: 'metric', label: 'Metric' },
        { key: 'value', label: 'Value' },
        { key: 'change', label: 'Change' },
        { key: 'period', label: 'Period' },
    ]
};

// Full export with format selection
export function exportData(data, type, format = 'csv', customTitle = null) {
    const columns = columnConfigs[type];
    const title = customTitle || `NextGen Drive ${type.charAt(0).toUpperCase() + type.slice(1)} Report`;
    const filename = `nextgen_${type}`;

    switch (format) {
        case 'csv':
        case 'excel':
            exportToCSV(data, columns, filename);
            break;
        case 'json':
            exportToJSON(data, filename);
            break;
        case 'pdf':
            exportToPDF(data, columns, title, filename);
            break;
        default:
            exportToCSV(data, columns, filename);
    }
}
