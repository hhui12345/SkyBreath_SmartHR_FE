# Employment Contract Management System - Implementation Guide

## Overview
This document provides comprehensive information about the Employment Contract Management module implemented in the SkyBreath SmartHR frontend application.

## Features Implemented

### 1. **Create Employment Contract**
- Create new employment contracts with the following fields:
  - Employee selection
  - Contract type (Permanent, Temporary, Seasonal, Probation)
  - Start date
  - End date (optional for permanent contracts)
  - Salary
  - Position
  - Department
  - Description/Notes

### 2. **Edit Employment Contract**
- Modify existing contracts
- Cannot change the employee (disabled field)
- Can update contract type, dates, salary, position, department, and description

### 3. **View Contract Details**
- Display complete contract information in a modal
- Shows contract status with color-coded badges
- Displays contract type, position, department, and salary
- Shows employment period
- Shows termination details if applicable
- Download contract functionality

### 4. **Terminate Contract**
- Terminate active contracts with:
  - Termination date
  - Reason for termination (Resignation, Company Termination, Mutual Agreement, Retirement, Death, Contract End)
  - Severance pay (optional)
  - Notes
- Confirmation modal with warning message
- Status automatically changes to "Terminated"

### 5. **Search Contracts**
- Real-time search functionality
- Searches across employee names and other relevant fields
- Pagination support

### 6. **Export Contract List**
- Export contracts to Excel format
- Uses XLSX format with current date in filename
- Downloads automatically to user's device

## File Structure

```
src/
├── app/(protected)/
│   └── contracts/
│       ├── page.jsx                          # Main contracts page
│       ├── layout.jsx                         # Contracts route layout
│       └── components/
│           ├── ContractTable.jsx             # Table component with search
│           ├── ContractFormModal.jsx         # Create/Edit form modal
│           ├── ViewContractModal.jsx         # View details modal
│           ├── TerminateContractModal.jsx    # Terminate contract modal
│           └── DeleteContractModal.jsx       # Delete confirmation modal
├── services/
│   ├── contracts.service.js                  # API service for contracts
│   └── index.js                              # Updated to export contracts service
└── components/layout/
    └── Sidebar.jsx                           # Updated with Contracts menu item
```

## API Endpoints

The contracts service expects the following endpoints on your backend:

```javascript
// List all contracts with pagination and search
GET /contracts?page=1&limit=10&search=query

// Get contract list (without pagination)
GET /contracts/list

// Get contract by ID
GET /contracts/{id}

// Get contract details
GET /contracts/{id}/details

// Create new contract
POST /contracts
{
  employeeId: number,
  contractType: string,
  startDate: string (YYYY-MM-DD),
  endDate: string (YYYY-MM-DD) | null,
  salary: number,
  position: string,
  department: string,
  description: string
}

// Update contract
PUT /contracts/{id}
{
  contractType: string,
  startDate: string,
  endDate: string | null,
  salary: number,
  position: string,
  department: string,
  description: string
}

// Terminate contract
POST /contracts/{id}/terminate
{
  terminationDate: string (YYYY-MM-DD),
  reason: string,
  severancePay: number,
  notes: string
}

// Delete contract
DELETE /contracts/{id}

// Export contracts to Excel
GET /contracts/export
```

## Component Descriptions

### ContractTable.jsx
Displays contracts in a table format with:
- Employee name
- Contract type
- Status (color-coded)
- Start and end dates
- Action buttons (View, Edit, Terminate, Delete)
- Search functionality
- Pagination support

**Props:**
- `data`: Array of contracts
- `loading`: Boolean for loading state
- `search`: Search string
- `onSearchChange`: Search handler
- `pagination`: Pagination state
- `onPaginationChange`: Pagination handler
- `totalPages`: Total number of pages
- `onView`: View details handler
- `onEdit`: Edit handler
- `onDelete`: Delete handler
- `onTerminate`: Terminate handler

### ContractFormModal.jsx
Modal for creating and editing contracts with form validation.

**Props:**
- `isOpen`: Boolean to show/hide modal
- `onClose`: Close handler
- `onSubmit`: Submit handler
- `formData`: Form data object
- `onFormChange`: Form change handler
- `errors`: Validation errors object
- `employeeList`: Array of available employees
- `loading`: Boolean for loading state
- `mode`: "create" or "edit"
- `selectedContract`: Current contract being edited

### ViewContractModal.jsx
Read-only modal for viewing contract details with:
- Contract information
- Employee details
- Employment period
- Termination details (if applicable)
- Timestamps
- Download option

**Props:**
- `isOpen`: Boolean to show/hide modal
- `onClose`: Close handler
- `contract`: Contract object to display
- `loading`: Boolean for loading state

### TerminateContractModal.jsx
Modal for terminating contracts with:
- Termination date
- Termination reason
- Severance pay
- Notes
- Warning message

**Props:**
- `isOpen`: Boolean to show/hide modal
- `onClose`: Close handler
- `onSubmit`: Submit handler
- `contract`: Contract being terminated
- `formData`: Termination form data
- `onFormChange`: Form change handler
- `errors`: Validation errors
- `loading`: Boolean for loading state

### DeleteContractModal.jsx
Confirmation modal for deleting contracts.

**Props:**
- `isOpen`: Boolean to show/hide modal
- `onClose`: Close handler
- `onConfirm`: Confirm handler
- `contract`: Contract to delete
- `loading`: Boolean for loading state

## Contract Status Types

- **active**: Contract is currently in effect
- **inactive**: Contract hasn't started yet
- **terminated**: Contract has been terminated
- **expired**: Contract has reached its end date

## Contract Types

- **permanent**: Full-time permanent position
- **temporary**: Temporary/fixed-term position
- **seasonal**: Seasonal employment
- **probation**: Probation period contract

## Termination Reasons

- **resignation**: Employee resignation
- **termination**: Termination by company
- **mutual_agreement**: Mutual agreement to terminate
- **retirement**: Employee retirement
- **death**: Employee death
- **contract_end**: Natural end of contract period

## Integration with Existing System

The contracts module is fully integrated with the existing SmartHR system:

1. **Sidebar Navigation**: Added "Hợp đồng" (Contracts) menu item
2. **Employee Integration**: References employees from the employee service
3. **Toast Notifications**: Uses the existing toast notification system
4. **Styling**: Follows existing design patterns and Tailwind CSS configuration
5. **Validation**: Uses the existing validation library

## Usage Instructions

### For Users

1. **Navigate to Contracts**: Click "Hợp đồng" in the sidebar menu
2. **Create Contract**: Click "Tạo hợp đồng" button to open the create form
3. **Edit Contract**: Click the edit icon in the table row
4. **View Details**: Click the eye icon to view full contract details
5. **Terminate Contract**: Click the file icon on active contracts
6. **Delete Contract**: Click the trash icon (delete confirmation required)
7. **Search**: Use the search box to find contracts by employee name
8. **Export**: Click "Xuất Excel" to download contract list

### For Developers

1. **Add the service**: Already exported from `/src/services/index.js`
2. **Use the components**: Import from `/src/app/(protected)/contracts/components/`
3. **Customize**: Modify color schemes, labels, or field requirements as needed
4. **API Integration**: Ensure backend implements the specified endpoints

## Form Validation

The following fields are required:
- Employee
- Contract Type
- Start Date
- Salary
- Position
- Department

Optional fields:
- End Date (for permanent contracts)
- Description

Termination form requires:
- Termination Date
- Termination Reason

## Styling and Theme

The module uses:
- **Colors**: Indigo (primary), red (destructive), green (success), yellow (warning)
- **Font**: Inter (body text)
- **Components**: shadcn/ui style components
- **Responsive**: Mobile-first design with Tailwind CSS breakpoints

## Error Handling

- **API Errors**: Displayed as toast notifications
- **Validation Errors**: Shown inline with form fields
- **Delete Confirmation**: Prevents accidental deletion
- **Termination Warning**: Shows confirmation message

## Performance Considerations

1. **Pagination**: Uses server-side pagination to handle large datasets
2. **Lazy Loading**: Components load only when needed
3. **Search Debouncing**: Consider implementing on the backend
4. **Table Rendering**: Uses React Table for optimized rendering

## Future Enhancements

Potential features to add:
1. Bulk actions (export selected, bulk terminate)
2. Contract templates
3. Renewal reminders
4. Document upload/storage
5. Contract versioning/history
6. Email notifications
7. Advanced filtering (by status, type, date range)
8. Contract analytics dashboard

## Troubleshooting

### Contracts not loading?
- Check backend API endpoints are correctly implemented
- Verify authentication is working
- Check browser console for error messages

### Form submission fails?
- Verify all required fields are filled
- Check form validation rules
- Ensure API endpoint is accessible

### Export not working?
- Check that the export endpoint is implemented on backend
- Verify CORS settings allow file downloads
- Check file size limitations

## Dependencies

The contract module uses the following existing dependencies:
- React 19.2.3
- Next.js 16.1.5
- React Hook Form
- @tanstack/react-table
- Framer Motion
- Lucide React Icons
- Tailwind CSS
- Zod (for validation)

## Support

For issues or questions:
1. Check the implementation guide
2. Review API endpoint specifications
3. Check browser console for error messages
4. Review backend logs for API errors
