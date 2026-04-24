# Invoice Generator (CSV to PDF)

Desktop application for generating PDF invoices from CSV files.
The application allows structured customer data to be imported, configured, and exported as ready-to-use invoices.

---

## Features

* CSV import with configurable delimiter
* Automatic PDF invoice generation
* Invoice preview functionality
* Selectable output directory
* Configurable tax rate (e.g. 19% / 7%)
* Custom invoice number format
* Support for multiple line items per customer
* Logo upload (stored as Base64 and embedded in PDF)
* Modern UI built with Bootstrap

---

## Installation

```bash
git clone https://github.com/IvoGn/invoice-app.git
cd invoice-app
npm install
npm start
```

---

## Usage

1. Upload a CSV file
2. Configure settings:

   * Tax rate
   * Invoice number format
   * Output directory
3. Generate a preview
4. Export invoices as PDF

The application processes the CSV data and automatically generates structured invoice documents.

---

## Tech Stack

* Electron
* JavaScript
* HTML / CSS (Bootstrap)
* PDFKit
* csv-parser

---

## Author

Ivo Günther - Fullstack Web Developer
