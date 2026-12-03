# Geet

Geet is a simple music player for desktop

## Description

Geet is an electron based music player. It runs react js as the frontend and electron js as the back end.

Geet has almost all basic functions for a music player software. I can play .mp4, .flac, .ogg and more.
The UI of the app is divided into 4 parts, header, queue, main window, controls.

- Header - Header has the geet logo with the name. Three seperate tabs for easier access and window menu control buttons
- Queue - Queue shows the current queue of songs to play. The user can control thei music from this section
- Main Window = This is where everything is shown, the playlists, the folders and the home page
- Controls - this is the default control bar we see of every music player. I has all the necessary controls for music control along with the current playing music data

<img width="959" height="509" alt="Geet" src="https://github.com/user-attachments/assets/abb15875-c7e2-4acd-8107-644e4cf3cabe" />

## Features

- SQLite database for music data storage
- Shuffle, Repeat Buttons
- Modern UI
- Option to create custom playlists and add any song
- Unique queue system to show what's coming next

## Built With

- HTML
- CSS
- Javascript
- ReactJS
- Electron JS
- Tailwind CSS

## How to Install

Download the latest Windows Release from the [Releases](https://github.com/tanojimo/Geet/releases/tag/Music-Player)

After Downloading:

1. Double Click the .exe file.
2. Allow Windows security warning (This app has to virus, trust)

## Running From Source

If you want to run the application from source, install the required Python packages:

```Bash
pip install opencv-python mediapipe numpy sounddevice PySide6
```

Then make sure `hand_landmark.task` is located in the same directory as `main.py`.

Run:

```bash
python main.py
```

## Building From Source

Download [Node.js 22 LTS](https://nodejs.org/en/download) and [git](https://git-scm.com/install/windows)

Run

```
git clone https://github.com/tanojimo/Geet.git
```

Run

```
cd Geet
```

Run this to install dependencies

```
npm ci
```

Run the App

```
npm run dev
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
