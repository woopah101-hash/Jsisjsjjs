# Birthday Website for Dad

## Overview
A special birthday website that automatically unlocks at midnight Las Vegas time on October 19, 2025. Features a countdown timer that builds anticipation, then reveals a beautiful photo slideshow with birthday messages at the exact moment of his birthday.

## Purpose & Goals
- Create a heartfelt birthday surprise for Dad
- Build anticipation with an elegant countdown timer
- Automatically unlock slideshow at midnight October 19, 2025 (Las Vegas time)
- Display family photos and birthday messages in a sophisticated presentation
- Provide admin interface for adding/managing photos and messages

## Current State
**Status**: MVP Complete - Ready for content and testing

**Working Features**:
- ✅ Countdown timer with Las Vegas timezone handling
- ✅ Photo slideshow with smooth transitions
- ✅ Birthday message display
- ✅ Admin panel for photo/message management
- ✅ File upload system for photos
- ✅ Automatic unlock mechanism at midnight
- ✅ Responsive design for all devices
- ✅ Beautiful animations and transitions

## Recent Changes
**October 19, 2025**:
- Initial project setup
- Implemented data schemas for photos and messages
- Built countdown timer with Pacific timezone support
- Created photo slideshow with Ken Burns effect and smooth transitions
- Developed message display panel with elegant typography
- Built admin panel with photo/message upload functionality
- Implemented backend API endpoints for photo and message CRUD
- Added file upload handling with multer
- Configured design tokens following birthday celebration theme

## Project Architecture

### Frontend
**Tech Stack**: React, TypeScript, Tailwind CSS, Shadcn UI, Wouter, TanStack Query

**Pages**:
- `/` - Home page (countdown or slideshow based on time)
- `/admin` - Admin panel for managing content

**Components**:
- `countdown.tsx` - Countdown timer with Las Vegas timezone
- `slideshow.tsx` - Photo slideshow with navigation and message display
- `admin-panel.tsx` - Content management interface

**Design System**:
- Pre-reveal: Deep midnight blue gradient (230 35% 15% to 230 25% 8%)
- Post-reveal: Warm charcoal background (25 8% 18%)
- Accent colors: Champagne gold (40 60% 70%), Copper gold (30 65% 60%)
- Fonts: Playfair Display (serif), Inter (sans), Space Mono (mono)

### Backend
**Tech Stack**: Express.js, TypeScript, Multer

**Storage**: In-memory (MemStorage) - photos and messages stored in memory

**API Endpoints**:
- `GET /api/photos` - Fetch all photos
- `POST /api/photos` - Upload a new photo (multipart/form-data)
- `DELETE /api/photos/:id` - Delete a photo
- `GET /api/messages` - Fetch all messages
- `POST /api/messages` - Create a new message
- `DELETE /api/messages/:id` - Delete a message

**File Storage**: `uploads/` directory for photo files

### Data Models
**Photo**:
- id (auto-generated UUID)
- url (file path)
- caption (optional)
- order (display order)

**Message**:
- id (auto-generated UUID)
- text (birthday message)
- author (sender name)
- order (display order)

## User Preferences
- Dad's birthday: October 19, 2025
- Location timezone: Las Vegas (Pacific Time)
- Unlock time: Midnight (00:00:00) October 19, 2025 Las Vegas time

## Key Features

### Countdown Timer
- Displays days, hours, minutes, seconds until midnight October 19
- Uses Las Vegas timezone for accurate countdown
- Elegant card-based layout with pulsing seconds animation
- Automatically triggers page reload when countdown reaches zero

### Photo Slideshow
- Smooth fade transitions between photos (800ms)
- Keyboard navigation (arrow keys, escape)
- Thumbnail navigation strip
- Photo counter display
- Ken Burns subtle zoom effect on images
- Full-screen responsive display

### Message Display
- Toggle panel with slide-up animation
- Displays birthday wishes in elegant serif typography
- Author attribution
- Synchronized with current photo index

### Admin Panel
- Photo upload with drag-and-drop support
- Message creation form
- Preview grid of uploaded photos
- Delete functionality for both photos and messages
- Real-time updates with optimistic UI
- File validation (images only, 10MB max)

## Technical Details

### Timezone Handling
The app uses Las Vegas (Pacific Time) for all time calculations:
- Converts current time to Las Vegas timezone
- Compares against October 19, 2025 at 00:00:00
- Updates every second to check unlock status

### File Upload
- Uses multer for handling multipart/form-data
- Stores files in `uploads/` directory
- Validates file types (jpeg, jpg, png, gif, webp)
- Generates unique filenames with timestamps
- Serves files via Express static middleware

### State Management
- TanStack Query for server state
- Automatic cache invalidation after mutations
- Loading and error states for all async operations
- Optimistic UI updates

## How to Use

### For Admin (Before Birthday)
1. Visit `/admin` to access the admin panel
2. Upload family photos using the "Add Photo" button
3. Add birthday messages with the "Add Message" button
4. Photos and messages will appear in the slideshow at midnight

### For Dad (On Birthday)
1. Visit the website before midnight - see countdown timer
2. At exactly midnight Las Vegas time - slideshow automatically unlocks
3. Navigate photos using arrow buttons or keyboard
4. Toggle birthday messages with the message button
5. Swipe on mobile devices for navigation

## Dependencies
Key packages:
- React & React DOM
- TypeScript
- Tailwind CSS & Shadcn UI components
- TanStack Query (React Query v5)
- Wouter (routing)
- Express & Multer (backend)
- Lucide React (icons)
- date-fns (potential timezone utilities)

## Environment
- Node.js 20
- Development server on port 5000
- Automatic workflow restart on changes
