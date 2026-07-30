# Dynamic Post Composer

## Overview

The **Dynamic Post Composer** is a React.js application that allows users to compose social media posts for multiple platforms while enforcing platform-specific character limits. The application provides real-time validation, character counting, and instant feedback to improve the user experience.

This project was developed as part of a laboratory experiment to understand multi-platform content handling and real-time validation using React.js.

---

## Aim

To design and develop a dynamic post composer interface supporting multiple platforms with constraint validation.

---

## Objectives

- Understand multi-platform content handling.
- Implement real-time validation mechanisms.
- Design a responsive and user-friendly interface.
- Enforce platform-specific posting constraints.

---

## Features

- Select between multiple social media platforms.
- Real-time character counter.
- Platform-specific character limits.
- Instant validation feedback.
- Publish button disabled when validation fails.
- Responsive and clean user interface.

---

## Supported Platforms

| Platform | Character Limit |
|----------|----------------:|
| Twitter | 280 |
| LinkedIn | 3000 |
| Facebook | 63206 |
| Instagram | 2200 |

---

## Technologies Used

- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Node.js
- npm

---

## Project Structure

```
post-composer/
│
├── src/
│   ├── components/
│   │   ├── PostComposer.js
│   │   └── PostComposer.css
│   │
│   ├── App.js
│   └── index.js
│
├── package.json
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/your-username/post-composer.git
```

### Navigate into the project

```bash
cd post-composer
```

### Install dependencies

```bash
npm install
```

### Run the application

```bash
npm start
```

The application will start on:

```
http://localhost:3000
```

---

## Usage

1. Launch the application.
2. Select a social media platform.
3. Enter your post in the text area.
4. Monitor the live character count.
5. Receive instant validation feedback.
6. Publish the post only if it meets the platform's character limit.

---

## Validation Rules

- Character count updates in real time.
- The selected platform determines the maximum allowed characters.
- A success message is displayed when the post is valid.
- An error message is displayed when the limit is exceeded.
- The Publish button is disabled for invalid posts.

---

## Expected Output

The application displays:

- Platform selection dropdown
- Text area for writing posts
- Live character counter
- Validation status
- Publish button
- Responsive interface

---

## Future Enhancements

- Image and video upload support.
- Emoji picker.
- Hashtag suggestions.
- Draft saving.
- Dark mode.
- Platform-specific formatting.
- Multiple platform publishing.
- Backend integration with APIs.

---

## Learning Outcomes

After completing this project, the following concepts are demonstrated:

- React Components
- React Hooks (`useState`)
- State Management
- Event Handling
- Conditional Rendering
- Form Validation
- Responsive UI Design
- Component-Based Architecture

---

## Author

**Name:** *Your Name*

**Course:** B.Tech – Cyber Security

**Experiment:** Dynamic Post Composer Interface with Platform Validation

---

## License

This project is developed for educational and laboratory purposes.
Name:Kenyi Oliver
UID:24BCY70263
