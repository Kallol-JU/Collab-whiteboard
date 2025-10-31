# Collab-On-Canvas

A real-time, room-based collaborative whiteboard application built with Node.js, Socket.IO, and the HTML5 Canvas API. This app allows users to draw alone in "Solo Mode" or create and join private rooms to draw with others in real-time.

## Core Features

Real-time Collaboration: All drawings are broadcast in real-time to other users in the same room.

Private Rooms: Users can create a new session (which generates a unique Room ID) or join an existing session using an ID.

Solo Mode: By default, users are in "Solo Mode" for private drawing. No drawing data is sent to the server until they join a room.

## Drawing Tools:

Color Palette: A multi-color selection for your brush.

Brush Size: A slider to dynamically change the width of the brush.

Eraser: A dedicated eraser tool (which functions as a "white" brush).

## Canvas Controls:

Clear Canvas: Clears the entire canvas for all users in the room. (Note: You'll need to add the socket logic for this)

Save Drawing: Download the current canvas drawing as a .jpg or .png file.

## User Experience:

A clean, responsive, modal-based UI for creating/joining rooms.

Disabled "Leave" button that only activates when in a room.

Hover tooltips for all toolbar icons.

## Tech Stack

Frontend:

HTML5 (Utilizing the <canvas> element)

CSS3 (Modern styling for the toolbar, modal, and responsive layout)

JavaScript (ES6+) (Handling all DOM manipulation, drawing logic, and event handling)

Backend:

Node.js

Express.js (To serve the static frontend files)

Real-time Communication:

Socket.IO (For WebSocket-based room management and broadcasting drawing data)

## How to Use

Solo Drawing:

Open the app. You are in "Solo Mode" by default.

Use the toolbar to select colors, change brush size, draw, and erase. Your work is 100% private.

Starting a Collaboration (as Host):

Click the "Add People" (+) button.

In the pop-up modal, click the "Create" button.

A unique Room ID will be generated and shown to you.

Copy and share this ID with your collaborator.

You are now in the room, and the "Leave" button is active.

Joining a Collaboration (as Guest):

Open the app and click the "Add People" (+) button.

Get the Room ID from your collaborator.

Paste the ID into the input box and click "Join".

You will be placed in the same room as the host, and all drawings will be synced.

Leaving a Room:

Click the "Leave" button to disconnect from the room and return to "Solo Mode".

## How to Run Locally

To run this project on your local machine:

Clone the repository:

git clone https://github.com/Kallol-JU/Collab-whiteboard

cd collab-on-canvas

Install backend dependencies:

You will need Node.js and npm installed.

Run npm install to install express and socket.io.

npm install express socket.io

Start the server:

node server.js

(Your terminal should log: server started)

Open the app:

Open your web browser and go to:

http://localhost:8080

Test Collaboration:

Open a second browser window (or an incognito window) and go to the same http://localhost:8080 address.

Use the modal to create a room in one window and join it from the other.

## Author

Kallol Mukherjee

GitHub: @Kallol-JU

LinkedIn: kallol-mukherjee-a66413265
