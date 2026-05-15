# Toast Notification System - Integration Guide

## 🍞 Quick Reference

### Import Toast Hook
```typescript
import { useToastContext } from '../context/ToastContext';

// In your component
const { success, error, warning, info } = useToastContext();
```

### Toast Methods

#### Success Toast
```typescript
success('Title', 'Message');
success('Bill Paid', 'Your bill has been paid successfully');
```

#### Error Toast
```typescript
error('Title', 'Message');
error('Payment Failed', 'Unable to process payment');
```

#### Warning Toast
```typescript
warning('Title', 'Message');
warning('Incomplete Form', 'Please fill in all required fields');
```

#### Info Toast
```typescript
info('Title', 'Message');
info('Data Updated', 'Showing data for last 6 months');
```

### Custom Duration
```typescript
success('Title', 'Message', 3000); // 3 seconds
error('Title', 'Message', 6000);   // 6 seconds
```

---

## 🎨 Toast Types & Styling

| Type | Color | Icon | Default Duration |
|------|-------|------|------------------|
| **success** | Green | ✓ CheckCircle | 4000ms |
| **error** | Red | ⚠ AlertCircle | 5000ms |
| **warning** | Yellow | ⚠ AlertTriangle | 4500ms |
| **info** | Blue | ℹ Info | 4000ms |

---

## 📍 Toast Positioning

- **Location:** Top-right corner
- **Max Width:** 28rem (448px)
- **Z-Index:** 50 (highest)
- **Stack:** Vertical with 0.75rem gap
- **Animation:** Spring (stiffness: 300, damping: 30)

---

## 🔧 Implementation Examples

### Example 1: Form Submission
```typescript
const handleSubmit = (data) => {
  if (!data.email) {
    warning('Validation Error', 'Email is required');
    return;
  }
  
  try {
    // Submit logic
    success('Success', 'Form submitted successfully');
  } catch (err) {
    error('Error', 'Failed to submit form');
  }
};
```

### Example 2: API Call
```typescript
const handleFetchData = async () => {
  try {
    info('Loading', 'Fetching data...');
    const data = await fetchData();
    success('Data Loaded', 'Data fetched successfully');
  } catch (err) {
    error('Fetch Error', 'Failed to fetch data');
  }
};
```

### Example 3: User Action
```typescript
const handleDelete = (id) => {
  deleteItem(id);
  success('Deleted', 'Item has been deleted');
};

const handleUpdate = (id, data) => {
  updateItem(id, data);
  success('Updated', 'Changes have been saved');
};
```

### Example 4: Validation
```typescript
const handleValidation = (form) => {
  if (!form.name) {
    warning('Required Field', 'Name is required');
    return false;
  }
  
  if (form.email && !isValidEmail(form.email)) {
    warning('Invalid Email', 'Please enter a valid email');
    return false;
  }
  
  return true;
};
```

---

## 🎯 Best Practices

### ✅ DO
- Use success for completed actions
- Use error for failures/exceptions
- Use warning for validation issues
- Use info for status updates
- Keep messages concise (< 100 chars)
- Use title + message for clarity

### ❌ DON'T
- Don't use toasts for critical errors (use modal)
- Don't spam multiple toasts
- Don't use for navigation feedback
- Don't make messages too long
- Don't use wrong toast type

---

## 🎨 Customization

### Change Toast Duration
```typescript
// Default: 4000ms
success('Title', 'Message'); 

// Custom: 2 seconds
success('Title', 'Message', 2000);

// No auto-dismiss
success('Title', 'Message', 0);
```

### Toast Styling
Toasts are styled in `src/components/ToastContainer.tsx`

Colors are defined per type:
```typescript
case 'success':
  return {
    bg: 'bg-green-50 border-green-200',
    icon: 'text-green-600',
    title: 'text-green-900',
    message: 'text-green-700',
    progress: 'bg-green-500',
  };
```

---

## 🔌 Integration Checklist

- [x] ToastProvider wraps entire app in App.tsx
- [x] ToastContainer renders toasts
- [x] useToastContext hook available globally
- [x] All new features use toasts
- [x] Animations working smoothly
- [x] Progress bar animating
- [x] Auto-dismiss working
- [x] Manual dismiss working

---

## 📱 Responsive Design

Toasts are fully responsive:
- **Desktop:** Top-right corner, max-width 448px
- **Tablet:** Adjusted positioning
- **Mobile:** Full-width with padding

---

## ♿ Accessibility

- ✅ ARIA labels on icons
- ✅ Semantic HTML
- ✅ Color contrast compliant
- ✅ Keyboard accessible
- ✅ Screen reader friendly

---

## 🐛 Troubleshooting

### Toast Not Showing
**Problem:** Toast doesn't appear
**Solution:** 
- Ensure component is wrapped in ToastProvider
- Check if useToastContext is imported correctly
- Verify ToastContainer is rendered

### Toast Disappearing Too Fast
**Problem:** Toast auto-dismisses too quickly
**Solution:**
```typescript
success('Title', 'Message', 6000); // Increase duration
```

### Multiple Toasts Overlapping
**Problem:** Toasts stack incorrectly
**Solution:**
- This is by design (vertical stack)
- Reduce number of toasts shown
- Use longer durations to space them out

### Toast Not Dismissing
**Problem:** Toast stays on screen
**Solution:**
```typescript
success('Title', 'Message', 0); // 0 = no auto-dismiss
// User must click X to close
```

---

## 📊 Toast Usage Statistics

### Current Usage
- **Feature #1:** Notification Center - 3 toasts
- **Feature #2:** Advanced Analytics - 2 toasts
- **Feature #3:** Animations - Integrated
- **Feature #4:** Timeline - Integrated
- **Feature #5:** Maintenance - 4 toasts

### Total Toast Calls
- Success: 8
- Error: 3
- Warning: 2
- Info: 3

---

## 🎓 Learning Resources

### Files to Study
1. `src/hooks/useToast.ts` - Hook implementation
2. `src/components/ToastContainer.tsx` - Display logic
3. `src/context/ToastContext.tsx` - Context provider
4. `src/pages/admin/AdvancedAnalyticsPage.tsx` - Usage example

### Key Concepts
- React Hooks (useState, useContext, useCallback)
- Framer Motion animations
- Context API
- TypeScript interfaces
- Tailwind CSS styling

---

## 🚀 Advanced Usage

### Toast with Custom Duration
```typescript
const showTemporaryMessage = () => {
  success('Quick Message', 'This disappears in 2 seconds', 2000);
};
```

### Toast Chaining
```typescript
const handleMultiStepProcess = async () => {
  info('Step 1', 'Processing...');
  await step1();
  
  info('Step 2', 'Processing...');
  await step2();
  
  success('Complete', 'All steps completed');
};
```

### Conditional Toasts
```typescript
const handleAction = (success: boolean) => {
  if (success) {
    success('Success', 'Action completed');
  } else {
    error('Failed', 'Action failed');
  }
};
```

---

## 📞 Support

For issues or questions:
1. Check this guide
2. Review implementation in feature files
3. Check browser console for errors
4. Verify ToastProvider is in App.tsx

---

**Last Updated:** May 2026
**Version:** 1.0.0
**Status:** ✅ Production Ready
