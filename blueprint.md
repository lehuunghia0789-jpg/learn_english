# Project Blueprint: English Learning Platform

## 1. Project Overview

This document outlines the blueprint for creating a modern, feature-rich English learning platform. The platform will provide a comprehensive and engaging learning experience for users of all levels, from beginners to advanced learners. The application will be built using Next.js and will incorporate a variety of interactive features to make learning effective and enjoyable.

## 2. Design and Styling

The platform will feature a clean, modern, and intuitive design to enhance the user experience.

*   **Color Palette:** A sophisticated and inviting color scheme will be used to create a visually appealing interface. The primary colors will be complemented by a range of secondary colors to highlight key elements and provide visual interest.
*   **Typography:** A combination of elegant and readable fonts will be used to ensure clarity and readability.
*   **Iconography:** A consistent set of icons will be used throughout the application to provide visual cues and enhance usability.
*   **Layout:** A responsive and mobile-friendly layout will be implemented to ensure a seamless experience across all devices.

## 3. Core Features (Functional Requirements)

The platform will include the following core functional requirements:

### 3.1. User Management

*   **Đăng ký (Registration):** Users can create new accounts using email and password. The system will require email verification to activate the account.
*   **Đăng nhập/Đăng xuất (Login/Logout):** Users can log in to the system with their registered accounts and log out when needed.
*   **Quản lý Hồ sơ (Profile Management):** Users can view and edit basic personal information such as display name and avatar.
*   **Quên mật khẩu (Forgot Password):** Users can request to reset their password via their registered email.

### 3.2. Learning & Content

*   **Danh sách Khóa học/Chủ đề (Course/Topic List):** Display a list of courses or topics (e.g., "Basic Grammar", "IELTS Vocabulary Band 6.0", "Business Communication").
*   **Chi tiết Bài học (Lesson Details):** Each lesson must have detailed content, which may include:
    *   **Văn bản** (Text: theory, explanations).
    *   **Hình ảnh** (Images: illustrations).
    *   **Audio** (Audio: for pronunciation or sample conversations).
*   **Học từ vựng (Vocabulary Learning):**
    *   Display a list of vocabulary words by topic.
    *   Each vocabulary word needs: word, phonetic transcription, definition, part of speech, and example sentences.
    *   Include **âm thanh phát âm** (audio pronunciation) for each word.

### 3.3. Practice & Quizzes

*   **Làm bài tập (Exercises):** After each lesson or topic, there must be các bài tập related. Các dạng bài tập basic:
    *   **Trắc nghiệm (Multiple Choice):** Choose one correct answer.
    *   **Điền vào chỗ trống (Fill in the blank):** Type the missing word or phrase into the sentence.
*   **Kiểm tra & Chấm điểm (Quizzing & Grading):** The system can automatically grade after the user submits the exercise.
*   **Xem lại kết quả (Review Results):** Users can review their answers, see which questions were correct or incorrect, and view the correct answers.

### 3.4. Progress Tracking

*   **Bảng điều khiển cá nhân (Personal Dashboard):** An overview page displaying các thông tin such as:
    *   Lessons currently being followed.
    *   Completion progress of courses (e.g., 5/10 lessons).
*   **Lịch sử học tập (Learning History):** The system saves lessons and quizzes that users have completed.
*   **Đánh dấu đã hoàn thành (Mark as Complete):** Users can mark a lesson as "completed" to easily track.

### 3.5. Content Management (Admin Only)

*   **Quản lý Khóa học (Course Management):** Admin can **Tạo (Create), Xem (View), Sửa (Edit), Xóa (Delete)** courses.
*   **Quản lý Bài học (Lesson Management):** Admin can **Tạo (Create), Xem (View), Sửa (Edit), Xóa (Delete)** lessons and xếp chúng vào các khóa học tương ứng.
*   **Quản lý Từ vựng (Vocabulary Management):** Admin can **Tạo (Create), Xem (View), Sửa (Edit), Xóa (Delete)** vocabulary words and file âm thanh đi kèm.
*   **Quản lý Câu hỏi (Question Management):** Admin can **Tạo (Create), Xem (View), Sửa (Edit), Xóa (Delete)** questions for bài kiểm tra and gắn chúng with bài học liên quan.

## 4. Implementation Plan

The development process will be divided into the following phases:

*   **Phase 1: Foundation and Authentication (Completed)**
    *   Set up the Next.js project and basic application structure.
    *   Implement user authentication and profile management.
*   **Phase 2: Course and Lesson Management (Completed)**
    *   Develop the course and lesson creation and management system.
    *   Implement the content delivery and rendering components.
*   **Phase 3: Interactive Learning and Assessments (Completed)**
    *   Build the quiz and assessment engine.
    *   Create the vocabulary-building exercises and other interactive learning modules.
*   **Phase 4: Progress Tracking and Gamification (Completed)**
    *   Implement the user dashboard and progress tracking features.
    *   Integrate gamification elements to enhance user engagement.
*   **Phase 5: Administrative Tools and Analytics (Completed)**
    *   Develop the admin dashboard for managing the platform.
    *   Integrate analytics and reporting to track key metrics.
*   **Phase 6: Deployment and Launch**
    *   The development of the application is complete.
    *   **Deployment Note:** For Next.js server-side applications, Firebase Hosting (classic) is not directly supported. You should use Firebase App Hosting for deployment. Please refer to the official Firebase App Hosting documentation for detailed instructions: [https://firebase.google.com/docs/app-hosting](https://firebase.google.com/docs/app-hosting)
    *   Conduct final testing and launch the platform.
