# 📁 File Upload System

A modern full-stack **File/Image Upload System** built as a Week 4 Full
Stack Web Development task.

The project allows users to select or drag and drop files, validates
them on the frontend, uploads them to a Node.js/Express backend using
Multer, stores the actual files locally, saves file metadata in MongoDB,
and displays the uploaded file back in the UI.

The interface is designed with a clean, elegant and professional visual
style with **light/dark mode**, responsive layouts, Font Awesome icons,
image previews, upload progress and clear upload states.

------------------------------------------------------------------------

## 📌 Week 4 Task Requirements

The project fulfills the following requirements:

-   [x] Build a styled file/image upload component
-   [x] Support drag-and-drop file selection
-   [x] Support a styled file picker
-   [x] Show image preview before submission
-   [x] Show upload progress
-   [x] Connect frontend to a backend upload endpoint
-   [x] Store uploaded files locally
-   [x] Store file metadata in MongoDB
-   [x] Validate file type on the frontend
-   [x] Validate file size on the frontend
-   [x] Validate file type/size on the backend
-   [x] Display uploaded image after successful upload
-   [x] Provide a link to open the uploaded file
-   [x] Add upload success/error feedback
-   [x] Add loading state with spinner
-   [x] Add light/dark theme toggle
-   [x] Make the UI responsive
-   [x] Record an end-to-end upload demonstration for LinkedIn

------------------------------------------------------------------------

# ✨ Features

## Frontend

-   Drag and drop file upload
-   Styled file picker
-   Image preview
-   PDF file preview state
-   File type validation
-   File size validation
-   Upload progress indicator
-   Upload percentage
-   Uploading spinner
-   Upload complete state
-   Success and error notifications
-   Uploaded image rendering
-   Open uploaded file in a new tab
-   Upload another file
-   Remove selected file
-   Responsive design
-   Light mode
-   Dark mode
-   Theme preference stored in `localStorage`
-   Font Awesome icons
-   Inter typography
-   Professional minimalist UI

## Backend

-   Node.js
-   Express.js
-   Multer for multipart/form-data file uploads
-   CORS configuration
-   Environment variables with dotenv
-   Local file storage
-   Upload directory management
-   File validation
-   API error handling
-   MongoDB integration for file metadata

## Database

MongoDB stores metadata such as:

-   Original file name
-   Stored file name
-   File URL/path
-   MIME type
-   File size
-   Upload timestamp

The actual file is stored in the backend's local `uploads` directory.

------------------------------------------------------------------------

# 🛠️ Tech Stack

  Technology        Purpose
  ----------------- ---------------------------------
  React             Frontend UI
  Vite              Frontend development/build tool
  Tailwind CSS      Styling
  JavaScript        Application logic
  Font Awesome      Icons
  Axios             HTTP requests
  React Hot Toast   Notifications
  Node.js           Backend runtime
  Express.js        Backend API
  Multer            File upload handling
  MongoDB           File metadata storage
  Mongoose          MongoDB object modeling
  dotenv            Environment variables
  CORS              Frontend/backend communication

------------------------------------------------------------------------

# 🏗️ Project Architecture

``` text
                    ┌──────────────────────┐
                    │      React UI        │
                    │  File Upload Page    │
                    └──────────┬───────────┘
                               │
                               │ Axios
                               ▼
                    ┌──────────────────────┐
                    │    Express Server    │
                    │      REST API        │
                    └──────────┬───────────┘
                               │
                    ┌──────────┴───────────┐
                    │                      │
                    ▼                      ▼
             ┌──────────────┐      ┌──────────────┐
             │    Multer    │      │   MongoDB    │
             │ File Storage │      │ File Metadata│
             └──────┬───────┘      └──────────────┘
                    │
                    ▼
             ┌──────────────┐
             │   uploads/   │
             │ Actual Files │
             └──────────────┘
```

------------------------------------------------------------------------

# 📂 Project Structure

``` text
File-Upload-System/
│
├── client/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── FileUploader.jsx
│   │   │   └── ThemeToggle.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── FileUpload.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── services/
│   │   │   └── uploadService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── uploadController.js
│   │
│   ├── models/
│   │   └── File.js
│   │
│   ├── routes/
│   │   └── uploadRoutes.js
│   │
│   ├── uploads/
│   │   └── .gitkeep
│   │
│   ├── middleware/
│   │   └── uploadMiddleware.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

> Folder names can be adjusted to match the final implementation in the
> repository.

------------------------------------------------------------------------

# 🔄 Upload Flow

The complete upload flow works like this:

``` text
User selects/drops file
        ↓
Frontend validates file
        ↓
File preview is generated
        ↓
User clicks "Upload File"
        ↓
FormData is created
        ↓
Axios sends multipart/form-data
        ↓
Express receives request
        ↓
Multer processes the file
        ↓
File is stored in uploads/
        ↓
Metadata is saved in MongoDB
        ↓
Backend returns file information
        ↓
Frontend updates progress/status
        ↓
Uploaded file is rendered
        ↓
User can open the uploaded file
```

------------------------------------------------------------------------

# 🗄️ Storage Strategy

This project uses **two types of storage**.

## 1. Actual File

The physical file is stored locally inside:

``` text
server/uploads/
```

For example:

``` text
server/uploads/
├── image-1723456789.png
├── document-1723456790.pdf
└── photo-1723456791.jpg
```

## 2. File Metadata

MongoDB stores information about the uploaded file.

Example document:

``` json
{
  "originalName": "profile.png",
  "fileName": "profile-1723456789.png",
  "fileUrl": "/uploads/profile-1723456789.png",
  "fileType": "image/png",
  "fileSize": 245678,
  "createdAt": "2026-08-15T00:00:00.000Z"
}
```

This approach keeps the actual binary file in local storage while
MongoDB acts as the metadata/database layer.

------------------------------------------------------------------------

# 📦 Installation

## Prerequisites

Make sure you have installed:

-   Node.js
-   npm
-   MongoDB
-   Git

Check Node.js:

``` bash
node -v
```

Check npm:

``` bash
npm -v
```

------------------------------------------------------------------------

# ⚙️ Backend Setup

Navigate to the server:

``` bash
cd server
```

Install dependencies:

``` bash
npm install
```

Typical backend dependencies:

``` bash
npm install express mongoose multer cors dotenv
```

For development:

``` bash
npm install --save-dev nodemon
```

Create:

``` text
server/.env
```

Example:

``` env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/fileUploadDB
```

Start the backend:

``` bash
npm run dev
```

Backend should run on:

``` text
http://localhost:5000
```

------------------------------------------------------------------------

# 💻 Frontend Setup

Navigate to the client:

``` bash
cd client
```

Install dependencies:

``` bash
npm install
```

Install required UI/API packages if they are not already installed:

``` bash
npm install axios react-hot-toast
```

Font Awesome:

``` bash
npm install @fortawesome/fontawesome-svg-core
npm install @fortawesome/free-solid-svg-icons
npm install @fortawesome/react-fontawesome
```

Create:

``` text
client/.env
```

Add:

``` env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

``` bash
npm run dev
```

Frontend should run on:

``` text
http://localhost:5173
```

------------------------------------------------------------------------

# 🔐 Environment Variables

Never commit sensitive environment variables to GitHub.

## Client

``` env
VITE_API_URL=http://localhost:5000
```

## Server

``` env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/fileUploadDB
```

If MongoDB Atlas is used later, replace the local MongoDB connection
string with the Atlas connection string.

------------------------------------------------------------------------

# 🔌 API

## Upload File

### Endpoint

``` http
POST /api/upload
```

### Content-Type

``` text
multipart/form-data
```

### Form Field

``` text
file
```

### Example Postman Request

``` text
Method: POST

URL:
http://localhost:5000/api/upload
```

Body:

``` text
form-data
```

Key:

``` text
file
```

Type:

``` text
File
```

Select an image or PDF and send the request.

------------------------------------------------------------------------

# 📮 Postman Testing

Create a Postman collection:

``` text
File Upload System API
```

Add a request:

``` text
Upload File
```

Configuration:

``` text
POST
http://localhost:5000/api/upload
```

Go to:

``` text
Body → form-data
```

Add:

``` text
Key: file
Type: File
Value: Select your image/PDF
```

Click:

``` text
Send
```

A successful response should return information about the uploaded file.

------------------------------------------------------------------------

# ✅ Validation

## Frontend Validation

Allowed formats:

``` text
JPG
JPEG
PNG
WEBP
GIF
PDF
```

Maximum size:

``` text
5 MB
```

Invalid files are rejected before the request is sent.

## Backend Validation

The backend also validates the uploaded file.

This is important because frontend validation alone should never be
trusted.

------------------------------------------------------------------------

# 🎨 UI / UX

The interface follows a minimalist and professional visual direction.

## Typography

**Inter**

Weights:

``` text
400 - Regular
500 - Medium
600 - Semibold
700 - Bold
```

## Theme

### Light Mode

``` text
Background: Warm neutral
Cards: White
Text: Zinc / Charcoal
Borders: Light zinc
Accent: Emerald
```

### Dark Mode

``` text
Background: Zinc 950
Cards: Zinc 900
Text: White
Borders: Zinc 800
Accent: Emerald
```

The theme can be switched using the top-right theme button.

The selected theme is stored in:

``` text
localStorage
```

so it remains active after refreshing the page.

------------------------------------------------------------------------

# 🌙 Dark Mode

Theme behavior:

``` text
Dark Mode
   ↓
Click Theme Button
   ↓
Light Mode
```

and:

``` text
Light Mode
   ↓
Click Theme Button
   ↓
Dark Mode
```

The UI uses Tailwind's `dark:` classes with a manual `.dark` theme
class.

------------------------------------------------------------------------

# 🧩 Font Awesome

The project uses:

``` text
@fortawesome/react-fontawesome
@fortawesome/free-solid-svg-icons
```

Examples of icons used:

-   Cloud upload
-   File
-   Image
-   PDF
-   Check
-   Upload
-   Close
-   Error
-   Sun
-   Moon

------------------------------------------------------------------------

# 📊 Upload Progress

The upload component uses Axios upload progress events.

During upload:

``` text
Uploading file...
        45%
██████████░░░░░░░░░░
```

After completion:

``` text
Upload complete
        100%
████████████████████
```

The progress state remains visible after reaching 100% so the user can
clearly see that the upload has completed.

------------------------------------------------------------------------

# 🖼️ File Preview

For image files:

``` text
Selected Image
      ↓
Browser Preview
      ↓
Upload
```

Supported image previews include:

``` text
JPG
JPEG
PNG
WEBP
GIF
```

For PDFs, the UI displays a PDF document card before and after upload.

------------------------------------------------------------------------

# 🧪 Testing Checklist

## File Selection

-   [x] Select a valid JPG
-   [x] Select a valid PNG
-   [x] Select a valid WEBP
-   [x] Select a valid GIF
-   [x] Select a valid PDF
-   [x] Drag and drop a file
-   [x] Remove selected file

## Validation

-   [x] Reject unsupported file type
-   [x] Reject files larger than 5 MB
-   [x] Validate before sending request
-   [x] Backend validates uploaded file

## Upload

-   [x] Upload valid image
-   [x] Upload valid PDF
-   [x] Display upload progress
-   [x] Show loading spinner
-   [x] Disable upload button while uploading
-   [x] Show success notification
-   [x] Show error notification
-   [x] Show upload complete at 100%

## After Upload

-   [x] Display uploaded image
-   [x] Display uploaded file information
-   [x] Open uploaded file
-   [x] Upload another file

## UI

-   [x] Responsive layout
-   [x] Light mode
-   [x] Dark mode
-   [x] Theme persistence
-   [x] Professional typography
-   [x] Font Awesome icons
-   [x] Empty state
-   [x] Error state
-   [x] Loading state
-   [x] Success state
-   [x] 404 page

------------------------------------------------------------------------

# 🧪 Error Scenarios

The project handles common errors such as:

``` text
No file selected
Invalid file type
File larger than 5 MB
Upload request failed
Backend unavailable
MongoDB unavailable
Invalid API response
```

The user receives a clear error notification instead of being left with
a blank or confusing state.

------------------------------------------------------------------------

# 🔒 Security Considerations

The project includes basic upload security practices:

-   File type validation
-   File size validation
-   Backend validation
-   Controlled upload directory
-   Environment variables for configuration
-   CORS configuration
-   Random/generated stored file names

For a production deployment, additional security can be added:

-   Authentication and authorization
-   Rate limiting
-   Malware scanning
-   Cloud storage
-   Signed URLs
-   Stronger MIME/content validation
-   Object storage policies
-   HTTPS
-   Production CORS configuration

------------------------------------------------------------------------

# 📈 Development Phases

## Phase 1 --- Project Setup

-   Initialize project
-   Create frontend and backend
-   Configure Git
-   Configure environment variables
-   Install dependencies
-   Establish project structure

## Phase 2 --- Backend File Upload

-   Install Multer
-   Configure upload middleware
-   Create upload directory
-   Create upload endpoint
-   Test upload with Postman

## Phase 3 --- MongoDB Integration

-   Connect MongoDB
-   Create file metadata model
-   Save uploaded file information
-   Return metadata from API

## Phase 4 --- Frontend Integration

-   Create file upload UI
-   Connect React with backend
-   Send `FormData`
-   Display backend response
-   Render uploaded file

## Phase 5 --- Upload Experience

-   Drag and drop
-   File preview
-   File validation
-   Progress indicator
-   Loading state
-   Success/error notifications

## Phase 6 --- UI/UX Polish

-   Professional design
-   Responsive layout
-   Font Awesome icons
-   Inter font
-   Light/dark mode
-   Theme persistence
-   404 page
-   Better upload states

------------------------------------------------------------------------

# 🧠 What I Learned

Through this project, I practiced:

-   Handling file uploads in React
-   Working with `FormData`
-   Sending multipart requests using Axios
-   Tracking upload progress
-   Using Multer
-   Creating Express upload APIs
-   Connecting Node.js with MongoDB
-   Saving file metadata
-   Working with local file storage
-   Frontend and backend validation
-   Environment variables
-   CORS
-   React component architecture
-   Drag-and-drop interactions
-   Responsive UI development
-   Dark mode implementation
-   User feedback and loading states
-   Postman API testing

------------------------------------------------------------------------

# 🧑‍💻 Running the Complete Project

Open two terminals.

### Terminal 1 --- Backend

``` bash
cd server
npm run dev
```

### Terminal 2 --- Frontend

``` bash
cd client
npm run dev
```

Then open:

``` text
http://localhost:5173
```

Navigate to the file upload page if routing is configured:

``` text
http://localhost:5173/file-upload
```

------------------------------------------------------------------------

# 📝 Git Commands

Initialize Git:

``` bash
git init
```

Check status:

``` bash
git status
```

Add files:

``` bash
git add .
```

Commit:

``` bash
git commit -m "feat: implement file upload system"
```

Add GitHub remote:

``` bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
```

Push:

``` bash
git push -u origin main
```

------------------------------------------------------------------------

# 🚫 Git Ignore

The following should not be committed:

``` text
node_modules/
.env
.env.local
dist/
uploads/*
```

Keep the upload directory structure with:

``` text
server/uploads/.gitkeep
```

This allows Git to preserve the directory without committing
user-uploaded files.

------------------------------------------------------------------------

# 📸 Demo

The final demonstration should show:

1.  Opening the File Upload System
2.  Switching between dark and light mode
3.  Selecting an image
4.  Showing image preview
5.  Clicking Upload File
6.  Showing upload progress
7.  Showing 100% upload completion
8.  Displaying the uploaded image
9.  Opening the uploaded file
10. Uploading another file
11. Testing an invalid file
12. Showing the error message

------------------------------------------------------------------------

# 🎥 LinkedIn Demonstration

The project was developed as a Week 4 Full Stack Web Development task.

The demonstration video should show the complete end-to-end workflow:

``` text
React Frontend
      ↓
File Selection
      ↓
Validation
      ↓
Axios Request
      ↓
Express API
      ↓
Multer
      ↓
Local Storage
      ↓
MongoDB Metadata
      ↓
Response
      ↓
Rendered File
```

------------------------------------------------------------------------

# 🚀 Future Improvements

Possible production-level improvements:

-   Cloudinary integration
-   Amazon S3 integration
-   Firebase Storage
-   Multiple file uploads
-   Upload queue
-   Cancel upload
-   File management dashboard
-   Delete uploaded files
-   Download files
-   Authentication
-   User-specific file storage
-   File search
-   Pagination
-   Cloud storage URLs
-   File expiration
-   Virus/malware scanning
-   Upload history
-   Storage usage dashboard

------------------------------------------------------------------------

# 👨‍💻 Author

**Sabeer Alam**

Full Stack Web Developer

Built as part of a Full Stack Web Development Week 4 task.

------------------------------------------------------------------------

# 📄 License

This project is intended for learning, portfolio development and
educational purposes.
