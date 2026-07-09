# Data Flow Guide - Churrasco Restaurant Website

A walkthrough of data transmission, state updates, validation triggers, and analytics events inside the application.

---

## 🔁 Form Data & Validation Lifecycle
All interactive submissions (booking tables and sending inquiries) follow a clean, unified execution pipeline:

```mermaid
graph TD
    User[User Input] --> State[Component State Updated]
    State --> Submit[User Clicks Submit]
    Submit --> Validate{Validation Check}
    Validate -- Errors Found --> ErrorState[Show Field Error Highlights]
    Validate -- Valid Inputs --> Loader[Toggle Loading Animation]
    Loader --> MockCall[Simulate API Submission Delay]
    MockCall --> Log[Push to dataLayer GTM Event]
    Log --> Success[Render Success Screen confirmation]
```

---

## 📊 Analytics Event Pipelines (GTM)
The site registers interaction events to track conversions:

### 1. Reservation Inquiries
- **Hook Source**: `src/hooks/useBookTableForm.js`
- **GTM Event Name**: `book_table_submit`
- **Data Payload**:
  ```javascript
  {
    event: "book_table_submit",
    booking_guests: guestsCount,
    booking_date: dateString,
    booking_time: timeString,
    booking_source: originPage,
  }
  ```

### 2. Concierge Message Submissions
- **Component Source**: `src/components/contact/ContactForm.jsx`
- **GTM Event Name**: `contact_form_submit`
- **Data Payload**:
  ```javascript
  {
    event: "contact_form_submit",
    contact_name: nameString,
    contact_email: emailString,
    contact_subject: subjectString,
  }
  ```

---

## 🗺️ Outlet Map Coordination Flow
Updating the Google Map coordinate frame follows an event-based unidirectional flow:
1. **Selection**: User clicks "View Map Guide" inside `BranchDirectory.jsx`.
2. **Action Trigger**: Dispatches `onSelectBranch(id)` back to parent container `ContactContent.jsx`.
3. **State Change**: Parent updates `activeBranchId` state.
4. **Data Propagation**: Next.js pushes the new `activeBranch` object configurations (specifically `mapEmbedUrl` and coordinates) to `<InteractiveMap />`.
5. **View Update**: React unmounts/re-renders the Google Map iframe wrapped in Framer Motion transitions, scrolling to the map section automatically.
