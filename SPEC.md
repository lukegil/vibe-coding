# Vibe Coding Workshop - User Specification

## Overview
The Vibe Coding Workshop companion app is a client-side web application designed to guide users through learning "vibe coding" - using AI assistants to create software through natural language prompting.

## Target Audience
- People with little to no technical background
- Workshop participants learning to use AI for coding
- Users comfortable with basic computer operations (opening files, using browsers)

## Core Functionality

### Navigation System
- **4 distinct pages** with seamless navigation
- **Previous/Next buttons** for linear progression
- **Page indicators** showing current position and allowing direct navigation
- **Keyboard shortcuts** for power users (arrow keys, space, home/end)

### Page Content

#### 1. Welcome Page
- **Purpose**: Friendly introduction to the workshop
- **Content**: Large "Welcome" title with subtitle
- **Design**: Clean, inviting layout with beachy colors

#### 2. Intro Page  
- **Purpose**: Set context for the workshop experience with casual, beachy language
- **Content**: Hero-sized welcome text explaining vibe coding in surf-inspired metaphors
- **Design**: Rotated card with thick borders, retro colors, and playful styling

#### 3. Project Page 1: Simple Games
- **Purpose**: Guide users through creating their first AI-generated game
- **Layout**: Two-pane design
  - **Left pane**: New concepts (Simple Games, AI Prompting)
  - **Right pane**: Detailed project instructions for creating classic games
- **Learning Goals**: Basic prompting, file handling, browser testing

#### 4. Project Page 2: Complex Worlds
- **Purpose**: Advanced project for building sophisticated applications
- **Layout**: Two-pane design
  - **Left pane**: Advanced concepts (Complex Worlds, Debug Loop, Specifications)
  - **Right pane**: Instructions for building immersive experiences
- **Learning Goals**: Complex prompting, development cycles, specification writing

## User Experience Requirements

### Visual Design
- **Theme**: Retro beach vibes with 1960s-70s surf culture aesthetic
- **Colors**: Sunset oranges, burnt siennas, warm sands, ocean teals, and sage greens
- **Typography**: Chunky headline fonts with clean body text and casual accent fonts
- **Design Elements**: Thick outlines, rounded corners, subtle textures, and comic-style feel
- **Characters**: Floating surfer and coder emojis with speech bubbles
- **Animations**: Gentle bounces, rotations, and smooth transitions with playful micro-interactions

### Accessibility
- **Responsive**: Works well on medium to large screens
- **Keyboard Navigation**: Full keyboard accessibility
- **Visual Feedback**: Clear indication of current page and available actions
- **Error Prevention**: Disabled states for unavailable navigation options

### Performance
- **Client-side only**: No server dependencies
- **GitHub Pages compatible**: Static files only
- **Fast loading**: Optimized CSS and minimal JavaScript
- **Smooth interactions**: CSS transitions and animations

## Success Criteria
1. Users can easily navigate between all 4 pages
2. Content is clearly readable and engaging
3. Visual design feels friendly and approachable
4. App loads quickly and works offline
5. Instructions are clear for non-technical users
6. Workshop flow feels natural and progressive
