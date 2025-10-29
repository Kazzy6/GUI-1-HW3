// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // DOM elements
    const form = document.getElementById('rangeForm');
    const errorMessage = document.getElementById('errorMessage');
    const tableContainer = document.getElementById('tableContainer');

    // Generate initial table on page load
    generateTable(1, 10, 1, 10);

    // Handle form submission
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        handleFormSubmission();
    });

    /*
    Handles the form submission process
     */
    function handleFormSubmission() {
        // Get form values
        const minCol = parseInt(document.getElementById('minCol').value);
        const maxCol = parseInt(document.getElementById('maxCol').value);
        const minRow = parseInt(document.getElementById('minRow').value);
        const maxRow = parseInt(document.getElementById('maxRow').value);

        // Validate inputs
        const validationResult = validateInputs(minCol, maxCol, minRow, maxRow);

        if (validationResult.isValid) {
            // Hide error message
            hideErrorMessage();

            // Generate table 
            generateTable(minCol, maxCol, minRow, maxRow);
        } else {
            // Show error message
            showErrorMessage(validationResult.message);
        }
    }

    /*
    Validates user inputs
    {number} minCol - Minimum column value
    {number} maxCol - Maximum column value
    {number} minRow - Minimum row value
    {number} maxRow - Maximum row value
    returns {Object} Validation result with isValid flag and message
    */
    function validateInputs(minCol, maxCol, minRow, maxRow) {
        // Check if all inputs are numbers
        if (isNaN(minCol) || isNaN(maxCol) || isNaN(minRow) || isNaN(maxRow)) {
            return {
                isValid: false,
                message: 'All inputs must be valid numbers.'
            };
        }

        // Check if values are within allowed range
        if (minCol < -50 || maxCol > 50 || minRow < -50 || maxRow > 50) {
            return {
                isValid: false,
                message: 'All values must be between -50 and 50.'
            };
        }

        // Check if min values are less than max values
        if (minCol > maxCol) {
            return {
                isValid: false,
                message: 'Minimum column value must be less than or equal to maximum column value.'
            };
        }

        if (minRow > maxRow) {
            return {
                isValid: false,
                message: 'Minimum row value must be less than or equal to maximum row value.'
            };
        }

        // Check if range is too large
        const colRange = maxCol - minCol + 1;
        const rowRange = maxRow - minRow + 1;
        const totalCells = colRange * rowRange;

        if (totalCells > 10000) {
            return {
                isValid: false,
                message: `The table would be too large (${totalCells} cells). Please choose a smaller range.`
            };
        }

        // Check for reasonable table size
        if (colRange > 100 || rowRange > 100) {
            return {
                isValid: false,
                message: 'Table dimensions too large. Please keep each dimension under 100 values.'
            };
        }

        return {
            isValid: true,
            message: ''
        };
    }

    /*
    Generates the multiplication table
    {number} minCol - Minimum column value
    {number} maxCol - Maximum column value
    {number} minRow - Minimum row value
    {number} maxRow - Maximum row value
    */
    function generateTable(minCol, maxCol, minRow, maxRow) {
        // Clear previous table
        tableContainer.innerHTML = '';

        // Create table element
        const table = document.createElement('table');

        // Create header row
        const headerRow = createHeaderRow(minCol, maxCol);
        table.appendChild(headerRow);

        // Create table body
        createTableBody(table, minCol, maxCol, minRow, maxRow);

        // Add table to container
        tableContainer.appendChild(table);

        // Log table generation for debugging
        console.log(`Table generated: Columns ${minCol}-${maxCol}, Rows ${minRow}-${maxRow}`);
    }

    /*
    Creates the header row with column values
    {number} minCol - Minimum column value
    {number} maxCol - Maximum column value
    returns {HTMLTableRowElement} Header row element
    */
    function createHeaderRow(minCol, maxCol) {
        const headerRow = document.createElement('tr');

        // Add empty cell for top-left corner
        const emptyHeader = document.createElement('th');
        emptyHeader.textContent = 'x';
        emptyHeader.title = 'Multiplication symbol';
        headerRow.appendChild(emptyHeader);

        // Add column headers
        for (let col = minCol; col <= maxCol; col++) {
            const th = document.createElement('th');
            th.textContent = col;
            th.title = `Multiply by ${col}`;
            headerRow.appendChild(th);
        }

        return headerRow;
    }

    /*
    Creates the table body with multiplication results
    {HTMLTableElement} table - Table element
    {number} minCol - Minimum column value
    {number} maxCol - Maximum column value
    {number} minRow - Minimum row value
    {number} maxRow - Maximum row value
    */
    function createTableBody(table, minCol, maxCol, minRow, maxRow) {
        for (let row = minRow; row <= maxRow; row++) {
            const tr = document.createElement('tr');

            // Add row header
            const rowHeader = document.createElement('th');
            rowHeader.textContent = row;
            rowHeader.title = `Multiply ${row} by each column`;
            tr.appendChild(rowHeader);

            // Add multiplication cells
            for (let col = minCol; col <= maxCol; col++) {
                const td = document.createElement('td');
                const product = row * col;
                td.textContent = product;
                td.title = `${row} x ${col} = ${product}`;
                tr.appendChild(td);
            }

            table.appendChild(tr);
        }
    }

    /*
    Shows error message to user
    {string} message - Error message to display
     */
    function showErrorMessage(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';

        // Auto-hide error after 5 seconds
        setTimeout(hideErrorMessage, 5000);
    }

    /*
    Hides the error message
    */
    function hideErrorMessage() {
        errorMessage.style.display = 'none';
    }

    // Add input event listeners for real-time validation
    const inputs = form.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function () {
            // Clear error message when user starts typing
            hideErrorMessage();
        });
    });

    window.multiplicationTable = {
        validateInputs,
        generateTable,
        handleFormSubmission
    };
});