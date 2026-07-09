# Testing Blueprint - Churrasco Restaurant Website

Overview of the testing strategy, frameworks, and verification guidelines for the application.

---

## 🚦 Current Testing Status
> [!NOTE]
> **Not Found / Not Applicable**
> This application does not currently feature automated testing frameworks (like Jest, Vitest, Cypress, or Playwright) or test specs within the codebase. Verification is performed manually via browser validation and local Next.js compilations (`npm run build`).

---

## 📐 Recommended Testing Framework Integrations

To establish automated test coverage as the project scales, developers should implement the following testing structure:

### 1. Unit Testing (Jest & React Testing Library)
Designed to verify isolated functions, hooks, and component states.

#### Recommended Installation
```bash
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

#### Example Component Spec (`__tests__/ButtonWithBorder.test.jsx`)
```jsx
import { render, screen } from "@testing-library/react";
import ButtonWithBorder from "@/components/ButtonWithBorder";

describe("ButtonWithBorder Component", () => {
  it("renders text label successfully", () => {
    render(<ButtonWithBorder name="Test Button" />);
    expect(screen.getByRole("button")).toHaveTextContent("Test Button");
  });
  
  it("renders routing anchor when link is true", () => {
    render(<ButtonWithBorder name="Link" link={true} href="/test" />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/test");
  });
});
```

### 2. End-to-End (E2E) Testing (Playwright)
Designed to simulate user journeys, such as reservation requests and branch selections.

#### Recommended Installation
```bash
npm init playwright@latest
```

#### Example Playwright Spec (`tests/reservation.spec.js`)
```javascript
import { test, expect } from "@playwright/test";

test("User can successfully fill and submit a reservation request", async ({ page }) => {
  await page.goto("http://localhost:3000/book-table");
  
  // Select party size
  await page.selectOption('select[aria-label="Number of guests"]', '2');
  
  // Fill date and time
  await page.fill('input[placeholder="Select a date"]', '2026-08-15');
  await page.selectOption('select[aria-label="Select booking time"]', '12:00pm');
  
  // Submit request
  await page.click('button:has-text("Request Table Reservation")');
  
  // Verify GTM dataLayer pushes (optional) or mock responses
});
```
