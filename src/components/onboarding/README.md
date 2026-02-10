# Onboarding Components

This directory contains all the components for the multi-step employee onboarding form.

## Structure

### Step Components
- **PersonalInfoStep**: Collects personal information (name, email, phone, date of birth, address, etc.)
- **JobInfoStep**: Collects job information (department, position, employment type, start date, etc.)
- **BankTaxStep**: Collects financial and tax information (bank account, tax ID, insurance number, etc.)
- **EmergencyContactStep**: Collects emergency contact information (primary and secondary contacts)
- **DocumentsStep**: Handles document uploads (ID, certificates, health certificate, resume, etc.)
- **TeamAssignmentStep**: Assigns employee to team and manager, selects skills and access level

## Usage

The main onboarding page is located at `/app/(protected)/onboarding/page.jsx`

### Form Data Structure

```javascript
{
  // Personal Information
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  dateOfBirth: date,
  address: string,
  city: string,
  gender: 'male' | 'female' | 'other',

  // Job Information
  department: string,
  position: string,
  employmentType: 'fulltime' | 'parttime' | 'contract' | 'intern',
  startDate: date,
  employeeId: string,
  reportsTo: string,
  officeLocation: string,

  // Bank & Tax
  bankName: string,
  accountNumber: string,
  accountHolder: string,
  bankBranch: string,
  taxId: string,
  idType: 'id_card' | 'passport' | 'work_permit',
  idNumber: string,
  idIssuedDate: date,
  idIssuedPlace: string,
  insuranceNumber: string,

  // Emergency Contact
  emergency1Name: string,
  emergency1Relationship: string,
  emergency1Phone: string,
  emergency1Email: string,
  emergency1Address: string,
  emergency2Name: string,
  emergency2Relationship: string,
  emergency2Phone: string,
  emergency2Email: string,
  emergency2Address: string,

  // Documents
  documents: {
    idCard: File,
    certificate: File,
    healthCertificate: File,
    workExperience: File,
    resume: File
  },

  // Team Assignment
  team: string,
  manager: string,
  workstation: string,
  skills: string[],
  computerAsset: string,
  accessLevel: 'employee' | 'team_lead' | 'manager' | 'admin',
  notes: string
}
```

## Key Features

1. **Progress Tracking**: Visual progress bar and step indicator
2. **Form Validation**: Client-side validation for all required fields
3. **Step Navigation**: Previous/Next buttons to navigate through steps
4. **File Upload**: Support for document uploads with file validation
5. **Error Handling**: Clear error messages for validation failures
6. **Toast Notifications**: Success and error notifications

## Customization

### Adding New Fields
To add new fields to a step:
1. Add the field to the corresponding step component
2. Update the validation rules in the main page
3. Update the form data structure documentation

### Changing Step Order
Steps are defined in the `STEPS` array in the main page. Modify the order or add/remove steps as needed.

### API Integration
The submit handler in the main page currently logs to console. Replace the `console.log` with your actual API call:

```javascript
const response = await fetch('/api/onboarding', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
});
```

## Styling

All components use Tailwind CSS with the existing design system. The color scheme uses:
- Primary: Indigo (`indigo-500`, `indigo-600`)
- Neutral: Slate (`slate-*`)
- Status: Green (success), Red (error), Blue (info), Amber (warning)

## Accessibility

- All form fields have associated labels
- Error messages are properly linked to form fields
- Navigation buttons are keyboard accessible
- Screen reader support for progress indicators
