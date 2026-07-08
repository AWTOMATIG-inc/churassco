# Environment Variables - Churrasco Restaurant Website

A reference guide for environment variables used to configure analytics tracking in the application.

---

## 🔑 Configuration Variables

The application requires the following environment variables:

| Variable Name | Description | Required? | Example Value | Scope |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID. Configures tracking integrations for bookings and inquiries. | **Required** | `GTM-N843G7V` | Client & Server |

---

## ⚙️ Usage Guidelines
- **Client Access**: The `NEXT_PUBLIC_` prefix makes this variable accessible in the browser, allowing client-side scripts to load and trigger the Tag Manager container.
- **Local Configurations**:
  Define this variable in a `.env` file in the root of the project:
  ```env
  NEXT_PUBLIC_GTM_ID=GTM-N843G7V
  ```
- **Security Warning**: Do not include actual server credentials or database passwords inside files with the `NEXT_PUBLIC_` prefix, as they are exposed to the client.
