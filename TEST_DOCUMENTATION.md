# Test Suite Documentation - CV & Interview Testing

## Overview
This test suite provides comprehensive coverage for CV (Profile) and Interview functionality in the AI Interview Marketplace application.

## Test Files

### 1. onboarding.test.js
Tests for user onboarding and CV/profile setup process.

**Test Suites:**
- **Role Selection** - Validates role selection (INTERVIEWER vs INTERVIEWEE)
- **Interviewer Profile Validation** - Tests all required fields for interviewer profiles
- **Category Selection** - Tests category management and uniqueness
- **Bio Validation** - Tests bio text constraints (max 300 characters)
- **Form State Management** - Tests form updates and data persistence
- **Submit Validation** - Tests form submission rules

**Key Scenarios Covered:**
- ✅ Accepting valid INTERVIEWER and INTERVIEWEE roles
- ✅ Validating complete interviewer profiles with all fields
- ✅ Rejecting profiles with missing required fields (title, company, bio, categories)
- ✅ Validating years of experience is positive numeric value
- ✅ Enforcing 300-character limit on bio
- ✅ Managing multiple category selections
- ✅ Preventing submission of incomplete interviewer profiles
- ✅ Allowing INTERVIEWEE submission with role only

### 2. interview.test.js
Tests for interview session management and AI question generation.

**Test Suites:**
- **AI Question Generation** - Tests question generation with valid categories
- **Category Selection in Interview** - Tests category selection during interviews
- **Question Rendering** - Tests display and formatting of questions
- **Interview Call Management** - Tests interview session tracking
- **Question Generation Loading State** - Tests loading indicators
- **Error Handling** - Tests error states and user messaging
- **Multiple Question Sessions** - Tests handling multiple question generation requests
- **Integration with Categories** - Tests question generation workflow

**Key Scenarios Covered:**
- ✅ Generating questions for CODING, SYSTEM_DESIGN, BEHAVIORAL categories
- ✅ Preventing generation for invalid categories
- ✅ Validating selected categories exist in available list
- ✅ Disabling/enabling generate button based on selection
- ✅ Rendering questions with numbering and formatting
- ✅ Handling empty question states
- ✅ Tracking interview duration and status
- ✅ Showing loading states during generation
- ✅ Displaying error messages gracefully
- ✅ Supporting multiple question generation sessions

### 3. integration.test.js
End-to-end tests for combined CV and Interview workflows.

**Test Suites:**
- **Interviewer Onboarding to Interview Session** - Tests flow from profile setup to interviews
- **Interview Session Lifecycle** - Tests complete session flow
- **Profile to Questions Flow** - Tests question generation respects profile categories
- **Interview Preparation Checklist** - Tests readiness verification
- **User Role Specific Workflows** - Tests different flows for different roles
- **Data Validation Across Workflow** - Tests data consistency across steps
- **Error Recovery** - Tests recovery from failures
- **End-to-End Interview Workflow** - Complete workflow test

**Key Scenarios Covered:**
- ✅ Completing interviewer onboarding before interviews
- ✅ Using profile categories for question generation
- ✅ Restricting questions to interviewer specialties
- ✅ Validating all required fields before proceeding
- ✅ Maintaining data consistency across workflow
- ✅ Persisting data during navigation
- ✅ Recovering from submission failures
- ✅ Showing user-friendly error messages
- ✅ Complete end-to-end workflow validation

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run tests with coverage report
```bash
npm run test:coverage
```

### Run specific test file
```bash
npm test onboarding.test.js
```

### Run tests matching a pattern
```bash
npm test -- --testNamePattern="Profile Validation"
```

## Test Coverage Goals

- **Branches:** 50%
- **Functions:** 50%
- **Lines:** 50%
- **Statements:** 50%

Current test files cover:
- Profile validation logic
- Form state management
- Category selection and validation
- Question generation workflows
- Interview session management
- Error handling and recovery
- End-to-end user flows

## Key Test Patterns

### 1. Profile Validation Pattern
```javascript
const isValid = 
  form.title?.trim() &&
  form.company?.trim() &&
  form.yearsExp &&
  form.bio?.trim() &&
  form.categories?.length > 0;
expect(isValid).toBe(true);
```

### 2. Category Management Pattern
```javascript
if (!categories.includes(newCategory)) {
  categories = [...categories, newCategory];
}
categories = categories.filter(c => c !== categoryToRemove);
```

### 3. State Preservation Pattern
```javascript
const updatedForm = { ...form, updatedField: newValue };
// Other fields remain unchanged
expect(updatedForm.otherField).toBe(originalValue);
```

### 4. Workflow Validation Pattern
```javascript
// Step by step workflow validation
expect(step1Complete).toBe(true);
expect(step2CanBegin).toBe(true);
expect(finalResultValid).toBe(true);
```

## Integration with CI/CD

Add to your CI/CD pipeline:
```yaml
test:
  script:
    - npm install
    - npm run test:coverage
  coverage: '/Lines\s*:\s*(\d+\.\d+)%/'
```

## Future Test Enhancements

1. **Component Tests** - Add React component testing with @testing-library/react
2. **API Mocking** - Add MSW (Mock Service Worker) for API endpoint testing
3. **E2E Tests** - Add Cypress or Playwright for full user flow testing
4. **Performance Tests** - Add performance benchmarks for form submissions
5. **Accessibility Tests** - Add accessibility testing with jest-axe

## Debugging Tests

### View detailed test output
```bash
npm test -- --verbose
```

### Debug specific test
```bash
node --inspect-brk node_modules/.bin/jest --runInBand onboarding.test.js
```

Then open `chrome://inspect` in Chrome

### View coverage report
```bash
npm run test:coverage
open coverage/lcov-report/index.html
```

## Test Data

### Sample Interviewer Profile
```javascript
{
  role: 'INTERVIEWER',
  title: 'Senior Software Engineer',
  company: 'Google',
  yearsExp: 5,
  bio: 'Experienced interviewer specializing in systems design',
  categories: ['SYSTEM_DESIGN', 'CODING']
}
```

### Sample Interview Questions
```javascript
[
  { question: 'What is a closure?', answer: 'A closure is...' },
  { question: 'Explain promises', answer: 'Promises are...' },
  { question: 'What is hoisting?', answer: 'Hoisting is...' }
]
```

### Valid Categories
- CODING
- SYSTEM_DESIGN
- BEHAVIORAL
- DATABASE

## Support & Maintenance

- Review and update tests with each feature change
- Maintain >50% code coverage
- Add tests before fixing bugs (TDD approach)
- Keep test dependencies updated
- Document new test patterns as they emerge
