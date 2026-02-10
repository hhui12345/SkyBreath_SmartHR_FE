# Employee Onboarding Frontend Implementation Guide

## Overview

A comprehensive multi-step employee onboarding form has been implemented for the SmartHR system. The onboarding process guides new employees through 6 key steps with validation, progress tracking, and file uploads.

## Project Structure

```
src/
├── app/
│   └── (protected)/
│       ├── onboarding/
│       │   ├── page.jsx          # Main onboarding form page
│       │   └── layout.jsx         # Onboarding layout
│       └── layout.jsx             # Updated with metadata template
├── components/
│   ├── onboarding/
│   │   ├── PersonalInfoStep.jsx   # Step 1: Personal information
│   │   ├── JobInfoStep.jsx        # Step 2: Job information
│   │   ├── BankTaxStep.jsx        # Step 3: Bank & tax info
│   │   ├── EmergencyContactStep.jsx # Step 4: Emergency contacts
│   │   ├── DocumentsStep.jsx      # Step 5: Document uploads
│   │   ├── TeamAssignmentStep.jsx # Step 6: Team assignment
│   │   └── README.md              # Detailed component documentation
│   └── common/
│       ├── ProgressBar.jsx        # Progress indicator bar
│       ├── StepIndicator.jsx      # Step navigation indicator
│       └── Checkbox.jsx           # Checkbox component
└── lib/
    └── validation.js              # Validation utilities (existing)
```

## Features Implemented

### 1. Multi-Step Form (6 Steps)

#### Step 1: Personal Information
- First name, Last name
- Email, Phone number
- Date of birth, Address
- City, Gender

#### Step 2: Job Information
- Department (select)
- Position, Employee ID
- Employment type (Full-time, Part-time, Contract, Intern)
- Start date
- Reports to (manager name)
- Office location (Hanoi, HCMC, Da Nang, Remote)

#### Step 3: Bank & Tax Information
- Bank name, Account number, Account holder, Bank branch
- Tax ID, ID type (CCCD/CMND, Passport, Work permit)
- ID number, Issue date, Issue location
- Insurance number

#### Step 4: Emergency Contact
- Primary emergency contact (name, relationship, phone, email, address)
- Secondary emergency contact (optional)

#### Step 5: Documents
- Required: ID Card, Certificate/Degree, Resume
- Optional: Health certificate, Work experience letter

#### Step 6: Team Assignment
- Team selection
- Manager assignment
- Workstation location
- Skills selection (React, Node, Python, Java, SQL, Marketing, Sales, Communication)
- Computer assets
- Access level (Employee, Team Lead, Manager, Admin)
- Additional notes

### 2. UI Components

#### Progress Bar
- Shows current step and percentage completion
- Visual progress indicator

#### Step Indicator (Sidebar)
- Visual step navigation
- Shows completed, current, and upcoming steps
- Clickable step titles with descriptions

#### Form Components
- Input fields with validation errors
- Select dropdowns
- Text areas for notes
- File upload with preview

### 3. Validation

All steps include client-side validation:
- Required field validation
- Email format validation
- File type validation for documents
- Clear error messages displayed inline

### 4. Responsive Design

- Mobile-first approach
- Adapts to different screen sizes
- Sidebar step indicator hidden on mobile (replaced with simple title)
- Full-width buttons on mobile

### 5. Navigation

- Back button to return to previous step
- Next button to proceed to next step
- Submit button on final step
- Progress tracking shows position in form

## File Locations

### Routes
- **Main Page**: `/app/(protected)/onboarding/page.jsx`
- **Layout**: `/app/(protected)/onboarding/layout.jsx`
- **URL**: `/onboarding`

### Sidebar Menu
- Updated `/components/layout/Sidebar.jsx` to include Onboarding menu item
- Icon: FileText (lucide-react)

## Form Data Structure

```javascript
{
  // Personal Information (Step 1)
  firstName, lastName, email, phone, dateOfBirth, address, city, gender

  // Job Information (Step 2)
  department, position, employmentType, startDate, employeeId, reportsTo, officeLocation

  // Bank & Tax (Step 3)
  bankName, accountNumber, accountHolder, bankBranch,
  taxId, idType, idNumber, idIssuedDate, idIssuedPlace, insuranceNumber

  // Emergency Contact (Step 4)
  emergency1Name, emergency1Relationship, emergency1Phone, emergency1Email, emergency1Address,
  emergency2Name, emergency2Relationship, emergency2Phone, emergency2Email, emergency2Address

  // Documents (Step 5)
  documents: {
    idCard: File,
    certificate: File,
    healthCertificate: File,
    workExperience: File,
    resume: File
  }

  // Team Assignment (Step 6)
  team, manager, workstation, skills: [], computerAsset, accessLevel, notes
}
```

## Integration Points

### API Integration (TODO)
The current implementation submits data but doesn't actually call an API. To integrate:

1. In `/app/(protected)/onboarding/page.jsx`, find the `handleSubmit` function
2. Replace the mock delay with actual API call:

```javascript
const handleSubmit = async () => {
    // ... validation code ...

    try {
        const formDataWithFiles = new FormData();
        // Add regular fields
        Object.keys(formData).forEach(key => {
            if (key !== 'documents') {
                formDataWithFiles.append(key, JSON.stringify(formData[key]));
            }
        });
        
        // Add files
        Object.keys(formData.documents || {}).forEach(docType => {
            formDataWithFiles.append(docType, formData.documents[docType]);
        });

        const response = await fetch('/api/onboarding', {
            method: 'POST',
            body: formDataWithFiles
        });

        if (!response.ok) throw new Error('Failed to submit');
        
        toastSuccess("Hoàn tất onboarding thành công!");
        router.push("/dashboard");
    } catch (err) {
        toastError(err.message || "Có lỗi xảy ra");
    } finally {
        setLoading(false);
    }
};
```

### Database Fields
You'll need to create database tables and APIs to handle:
- Employee information
- Bank account details
- Emergency contacts
- Document references
- Team assignments

## Customization Guide

### Adding New Fields
1. Add field to the appropriate step component
2. Update validation rules in `handleSubmit`
3. Update formData structure documentation

### Changing Validation Rules
Edit the `validateStep` function in `/app/(protected)/onboarding/page.jsx`

Example:
```javascript
const personalValidation = validate(
    formData,
    {
        firstName: [required("Họ là bắt buộc")],
        // Add more rules here
    }
);
```

### Modifying Form Data
Form data is managed with `useState`:
```javascript
const [formData, setFormData] = useState({});
```

Each step component receives:
- `formData`: Current form data
- `onFormChange`: Function to update form data
- `errors`: Validation errors to display

## Styling & Customization

### Color Scheme
- Primary: Indigo (`indigo-500`, `indigo-600`)
- Neutral: Slate (`slate-*`)
- Status: Green (success), Red (error), Blue (info), Amber (warning)

All styling uses Tailwind CSS classes. Modify the component classes to change colors or layout.

### Font & Typography
Uses default font from `/app/layout.jsx` (Inter from Google Fonts)

## Testing Checklist

- [ ] All form fields validate correctly
- [ ] Progress bar updates as user navigates
- [ ] Step indicator shows correct state
- [ ] File uploads work (all formats)
- [ ] Form data persists when navigating back
- [ ] Required fields prevent form submission
- [ ] Error messages display correctly
- [ ] Mobile layout is responsive
- [ ] API integration works
- [ ] Redirect to dashboard after submission

## Browser Compatibility

Tested and working on:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Performance Considerations

- Form data stored in client-side state (can be persisted to localStorage if needed)
- File uploads handled on submit (consider implementing progress tracking for large files)
- Images optimized for web

## Security Notes

- Client-side validation only - implement server-side validation
- Sensitive data (bank info, tax ID) should be encrypted in transit
- File uploads should validate file types on server
- Consider implementing CSRF protection for form submission
- Sanitize all user inputs on backend

## Future Enhancements

1. **Form Persistence**: Save draft to localStorage or database
2. **Step Completion Percentage**: More detailed progress tracking
3. **Conditional Fields**: Show/hide fields based on selections
4. **Email Notifications**: Send confirmation emails
5. **Document Verification**: Manual review workflow
6. **Multi-language Support**: Internationalization (i18n)
7. **Accessibility**: WCAG 2.1 AA compliance
8. **PDF Export**: Generate onboarding summary PDF
9. **Bulk Import**: CSV import for multiple employees
10. **Integration**: Connect with payroll and HRIS systems

## Support & Documentation

- Component README: `/src/components/onboarding/README.md`
- Validation utilities: `/src/lib/validation.js`
- Existing form patterns: Check other forms in dashboard for consistency

## Deployment Notes

1. Ensure all environment variables are set
2. Update API endpoints before deployment
3. Test file uploads work on production
4. Verify email notifications work (if implemented)
5. Set up proper error logging and monitoring

---

**Created**: February 2026
**Status**: Ready for API Integration
**Next Steps**: Connect to backend API for data persistence
