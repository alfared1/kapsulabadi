# KapsulAbadi   Time Capsule dApp

## Overview
KapsulAbadi is a time capsule application where users can create and store immutable messages on the Internet Computer blockchain. Users authenticate with Internet Identity and can create personal capsules that are permanently locked on-chain.

## Authentication
- Internet Identity integration for user authentication
- No email/password registration required
- Users identified by their Internet Computer principal

## Core Features

### Dashboard ("Brankas Saya")
- Display list of user's capsules showing title and creation date
- Grid layout: 1 column on mobile, 3 columns on desktop
- Navigation to create new capsules and read existing ones

### Create New Capsule
- Form with two inputs:
  - Capsule title (text input)
  - Message content (large textarea)
- "Lock Forever" button to save capsule permanently
- Success modal after successful creation
- Redirect to dashboard after successful save
- Status notifications for loading, success, and error states

### Read Capsule
- Read-only view of capsule content
- Display title, message, and creation date
- No edit or delete functionality

### Optional Features
- Share button for generating view-only links (owner-controlled)
- Light/dark mode toggle

## Backend Requirements
- Store capsules immutably on-chain
- Associate each capsule with owner's principal
- Only capsule owner can read their own capsules
- No edit or delete operations allowed
- Enforce message length limits
- Input sanitization for security

## UI/UX Design
- Modern, calm, minimalist design with emotional resonance
- Primary color: #00B8C6 (vivid cyan)
- Reflective and warm tone throughout
- Semibold headings with humanist body font
- Mobile-first responsive design
- Accessible forms with AA contrast compliance
- Clear focus indicators and visible labels
- Header with logo and logout functionality
- Hero section with tagline "KapsulAbadi\nSimpan kenangan Anda selamanya di blockchain" with high contrast text color that ensures strong readability and visual impact against the background image

## Technical Requirements
- Application language: Indonesian
- Responsive design for mobile and desktop
- Clear feedback states for all user actions
- Form validation and error handling

## Data Storage
The backend must store:
- Capsule title and content
- Creation timestamp
- Owner principal ID
- Capsules are immutable once created
