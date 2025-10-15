SLU-stagram (Mini-Instagram)
============================

Overview
--------

This project is Lab 2 for CSCI-4360/CSCI-5360 (Web Technologies), implementing a minimal, stateful photo-sharing application using **React 18** and **Vite**.

The application demonstrates core React principles: component composition, unidirectional data flow, controlled forms, and state management using `useState` and `useEffect`.

**Graduate Implementation:** This project includes the required **Persistence** using `localStorage` and **Routing** using `react-router-dom` to support profile views.

Technical Details
-----------------

### Component Tree & State Management

The application follows a **unidirectional data flow** pattern, with primary state management centralized in the root `App.jsx` component.

| Component         | Responsibility                                                     | State Role                                      |
|-------------------|--------------------------------------------------------------------|------------------------------------------------|
| **App.jsx**       | Root component; manages global state, routing, and persistence.    | **Source of Truth** (`posts`, `setPosts`).     |
| **Feed.jsx**      | Maps over the `posts` array and renders `PostCard` components.     | **Data Viewer** (receives `posts` as a prop).  |
| **PostCard.jsx**  | Displays a single post; handles local interactions.                | **Data Receiver** (`post`, `setPosts`).        |
| **Composer.jsx**  | Form to create a new post.                                         | **Event Trigger** (`setPosts` to prepend).     |
| **CommentForm.jsx** | Controlled form for comment input.                              | **Local State** (`text` input); updates post.  |
| **Profile.jsx**   | Filters posts by author handle via URL param. 

### Persistence (Graduate Requirement)

Post data (including likes, comments, and new posts) is persisted across page reloads using the browser's `localStorage` API.

-   A `useEffect` hook runs **on mount** (`[]` dependency) to hydrate the state from `localStorage`.

-   A separate `useEffect` hook runs **on every change to `posts`** (`[posts]` dependency) to serialize and save the current state.

### Routing (Graduate Requirement)

Client-side routing is handled by `react-router-dom`:

-   The root path (`/`) displays the full feed and the `Composer`.

-   The profile path (`/u/:handle`) renders the `Profile` component, which uses `useParams()` to filter posts by the specified author handle.

-   Author handles in `PostCard` are wrapped in `<Link>` components for seamless navigation.

Submission Evidence
-------------------

### Checkpoint 1: Functional Feed 

**Screenshot 1: Feed with Likes and New Comment** 

![](public/screenshots/liked_with_heart.png)

![](public/screenshots/not_liked.png)

![](public/screenshots/console_no_error.png)

### Checkpoint 2: Composer and Routing 

Shows a post created via the Composer and the filtered view after clicking an author handle.

**Screenshot 2: Composer and New Post** 
![](public/screenshots/comment_by_me.png)

![](public/screenshots/post_by_me.png)

**Screenshot 3: Filtered Profile View** 
![](public/screenshots/user_profile.png)

### Checkpoint 3: Polish (Styling & Accessibility)

Confirms responsive design, keyboard access, and proper accessibility attributes.

**Screenshot 4: Centered Layout and Font/Container Verification** 
![](public/screenshots/font_familyy.png)

![](public/screenshots/aria_false.png)

![](public/screenshots/aria_true.png)

**Screenshot 5: Button Hover and Accessibility Attributes**
![](public/screenshots/alt_text.png)

![](public/screenshots/like_hover.png)

![](public/screenshots/like_unhover.png)

**Screenshot 6: Console no Error**
![](public/screenshots/console_no_error.png)

**Screenshot 6: Localhost**
![](public/screenshots/localhost.png)
