# State Management - Churrasco Restaurant Website

An overview of how state is structured, managed, and shared across the Churrasco web application.

---

## 🎛️ State Architecture
Because this is a high-performance marketing and booking site, it avoids heavy state libraries (like Redux, MobX, or Zustand). Instead, it uses lightweight native React mechanisms:
1. **React Context**: Used for global UI state shared across multiple components (e.g. Header show/hide).
2. **Local Component State (`useState`)**: Used for individual widget interactions (e.g. active branch selectors, menu tabs, dynamic FAQ collapse/expand, dropdowns).
3. **Form Hooks State**: Used to handle input validations, text fields, and submissions.

---

## 🌐 Global UI Contexts

### HeaderContextProvider (`src/context/HeaderContextProvider.jsx`)
Exposes `isShowHeader` and `setIsShowHeader` to toggle navigation visibility.
- **Provider Scope**: Wraps the entire body component layout inside `src/app/layout.js`.
- **Usage**:
  ```javascript
  import { UseHeader } from "@/context/HeaderContextProvider";
  const { isShowHeader, setIsShowHeader } = UseHeader();
  ```

---

## 🔒 Form Hook State Lifecycle

### useBookTableForm Hook (`src/hooks/useBookTableForm.js`)
Manages inputs and submissions for the reservation system:
- **State Properties**: `selectedDate` (Pikaday), `isCustom` (flag to switch guest inputs), `guests` (preset size selection), `customGuests` (text field count), and `time` (dining slot selection).
- **Submissions**: Pushes parameters directly to `window.dataLayer` on submission, tracking the event (`book_table_submit`) along with values.

---

## 🔄 Dynamic Page Coordinating State

### Contact Page coordination (`src/components/contact/ContactContent.jsx`)
Coordinates branch selection and map frames:
- **Active Branch**: Holds the selected location ID (`activeBranchId`, defaults to `"khilgaon"`).
- **Interaction**:
  - The card grid (`BranchDirectory.jsx`) receives `activeBranchId` and `onSelectBranch`.
  - The map (`InteractiveMap.jsx`) receives the active branch coordinates and iframe details.
  - Selecting a new card triggers a state update, forcing the map iframe to swap links and smoothly scroll into viewport focus.
