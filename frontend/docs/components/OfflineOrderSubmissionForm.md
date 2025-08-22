# OfflineOrderSubmissionForm Component

## Description

This component allows users to submit orders while offline by saving them locally and synchronizing when back online.

## Features
- Form inputs for item and quantity with validation
- Saves orders to localStorage when offline
- Synchronizes saved orders automatically when online
- Displays sync status and errors

## Usage

```jsx
<OfflineOrderSubmissionForm />
```

## Offline Storage
- Uses localStorage key `offlineOrdersQueue` to store pending orders

## Synchronization
- Listens to `online` event to trigger sync
- Attempts sync on component mount if online

## Testing
- Covered by unit tests using Jest and React Testing Library
