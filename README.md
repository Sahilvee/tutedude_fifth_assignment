# development link here ->
https://thunderous-custard-4d5952.netlify.app/


#Overview
->  Project Description

This project demonstrates the creation and usage of a custom React hook (useFetch) to fetch data from an external API. The hook efficiently manages loading, error, and data states and exposes a refetch function for manual re-fetching.

->Enhancements
1️⃣ Custom Hook Design (useFetch)

Created a reusable hook named useFetch.

Accepted a URL as a parameter to make the hook generic and reusable.

Used Axios for cleaner API handling and better error responses.

Returned:

dataarray → fetched API data
loading → loading state
error → error object
refetch → manual re-fetch trigger

📌 Why useCallback?
To prevent unnecessary re-creation of the fetch function

2️⃣ State Management

Used useState for:

Loading state

API data

Error handling

Used useEffect to trigger initial data fetch.

Used useCallback to memoize the fetch function.

3️⃣ UI Enhancements

Skeleton Loader displayed while data is loading.

Error Component displays meaningful error messages when the API fails.

Refetch Button in the header allows manual retry.

Tailwind CSS used for responsive layout and styling.

4️⃣ Error Handling Strategy

Handled network errors gracefully.

Added developer instruction tooltip to simulate offline mode using DevTools.

Displayed error message and error code to help debugging.

5️⃣ Component Structure

App.jsx → Main component and layout

useFetch.js → Custom hook logic

Header.jsx → Header + refetch button

Skeletonload.jsx → Loading UI

Error.jsx → Error UI
