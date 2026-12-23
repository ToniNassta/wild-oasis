# The Wild Oasis

An internal hotel management app for the staff of a small boutique hotel with 8 cabins. Employees log in to manage cabins and bookings, check guests in and out, and follow sales and occupancy on a dashboard.

> This project was built while following **"The Ultimate React Course"** by Jonas Schmedtmann on Udemy. It is not an original idea. I started from the [course starter files](https://github.com/jonasschmedtmann/ultimate-react-course/tree/main/17-the-wild-oasis/starter).
>
> On top of that, following the course, I implemented the data fetching and mutations with React Query, the Supabase backend (database, authentication, storage and access policies), routing, all forms and validation, the reusable compound components (Modal, Menus, Table), filtering, sorting and pagination, the dashboard charts and dark mode.

## Demo video

[Watch the 2-minute demo](https://youtu.be/sab8oTnKZp8)

## Screenshots

### Dashboard

![Dashboard with stats, today's activity, stay duration and sales charts](screenshots/dashboard.png)

### Bookings

![Bookings table with status filter, sorting and pagination](screenshots/bookings.png)

### Booking details

![Booking detail page with guest, dates, price and payment status](screenshots/bookings-id.png)

### Check in

![Check-in page with optional breakfast and payment confirmation](screenshots/checkin.png)

### Cabins

![Cabins table with discount filter, sorting and row menu](screenshots/cabins.png)

### Create a new user

![Form for creating a new employee account](screenshots/users.png)

### Hotel settings

![Hotel settings form](screenshots/settings.png)

## Features

**Authentication**

- Only logged-in employees can use the app
- New employees are created from inside the app
- Each user can update their name, avatar and password

**Cabins**

- Table with image, name, capacity, price and discount
- Create, edit, duplicate and delete cabins, with image upload
- Filter by discount and sort by name, price or capacity

**Bookings**

- Table with filtering by status, sorting by date or amount, and server-side pagination
- Booking detail page with guest, dates, price and payment status
- Delete bookings

**Check in / check out**

- Check in a guest after confirming payment, with the option to add breakfast at check-in
- Check out guests from the bookings table, the booking page or the dashboard

**Dashboard**

- Stats for the last 7, 30 or 90 days: bookings, sales, check-ins and occupancy rate
- Sales chart and stay duration chart
- Today's arrivals and departures, with quick check-in and check-out

**Other**

- Hotel settings: booking length limits, maximum guests and breakfast price
- Dark mode, saved in local storage and based on the system preference by default
- Error boundary with a fallback page

## What I practiced

- Server state with React Query: queries, mutations, cache invalidation, prefetching the next page
- Compound component pattern: `Modal`, `Menus`, `Table`
- Forms with React Hook Form, including dependent validation between fields
- URL-based state for filters, sorting and pagination
- Supabase: Postgres tables with relations, Row Level Security policies, authentication, image storage

## Tech

React, Vite, React Router, React Query, React Hook Form, styled-components, Supabase, Recharts, react-hot-toast, react-error-boundary

## Getting started

```
npm install
npm run dev
```

The app connects to my Supabase project. To run it with your own backend, create a Supabase project with the `cabins`, `bookings`, `guests` and `settings` tables, two storage buckets (`cabin-images` and `avatars`), and update `src/services/supabase.js`.

**Demo login:** `test1@gmail.com` / `testtest`
