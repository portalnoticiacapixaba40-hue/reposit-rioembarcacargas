# **App Name**: CargaLink

## Core Features:

- User Authentication: Secure user authentication for companies, drivers, and administrators using Firebase Auth.
- Load Posting: Companies can post load details (origin, destination, value, type, weight) to Firestore.
- Load Searching & Filtering: Drivers and companies can search and filter available loads based on criteria such as location, type, and weight, presented via the UI.
- Automatic Fee Calculation: Calculates a 1.8% fee on each transaction using a Firebase Cloud Function.
- Mercado Livre API Integration: Integrates with the Mercado Livre API to handle payments.
- Admin Panel: An administrative panel for managing users, loads, and transactions. Login uses fixed credentials.
- Real-time Chat: Enable real-time chat functionality between shippers and drivers.

## Style Guidelines:

- Primary color: Deep blue (#1A237E), conveying trust and reliability for logistics operations.
- Background color: Very light blue (#E8EAF6), providing a clean and professional backdrop.
- Accent color: Purple (#7B1FA2), used for key actions and highlights, to grab the user's attention.
- Body and headline font: 'Inter', a sans-serif font providing a clean and modern look for both headlines and body text.
- Use of a right-facing truck icon to represent logistics operations, with a minimalist style for clarity.
- Clean and organized layout that prioritizes readability, easy navigation and intuitive information hierarchy.
- Subtle transition animations to provide visual feedback, confirming a user action.