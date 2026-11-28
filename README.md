# TaskFlow

TaskFlow is a task manager I built to practice React, TypeScript and Tailwind CSS. I wanted something simple that I would actually open every day, so I kept the interface clean and added a focus mode that helps me sit down and finish one thing at a time.

## What it does

You can add tasks with a category and a priority, tick them off when they are done, edit them, and delete them. Tasks are sorted so unfinished and high priority ones always stay on top. There is a search box, filters for category and status, and a progress bar that shows how much of your list is finished.

Everything is animated lightly. New tasks slide in, deleted tasks fade out, and the progress bar fills smoothly. If your device is set to reduce motion, the animations switch off.

## Focus mode

Press the target icon on any task and the screen switches to focus mode. You get a large timer with a progress ring and the name of the task you picked. Choose 15, 25 or 50 minutes, press start, and work. When the timer ends, a five minute break begins automatically, and the app counts how many focus sessions you have finished. You can mark the task as done straight from this screen, or press Escape to leave.

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4 and Lucide React for the icons. There are no other libraries, the animations are plain CSS.

## Running it on your machine

You need Node.js installed. Then run these commands inside the project folder.

```
npm install
npm run dev
```

Open the address that Vite prints in the terminal, usually localhost on port 5173.

To make a production build, run this and the result will be in the dist folder.

```
npm run build
```

## Where your data lives

Tasks are saved in your browser using localStorage, so they stay after a refresh. There is no backend and no account. The downside is that your tasks only exist in the browser you used, and clearing site data will remove them.

## How the code is organised

All the code is inside the src folder. The App component holds the state and the filtering logic. The components folder has the small pieces of the interface, which are the task form, a single task item, the progress card and the focus mode screen. The hooks folder has one custom hook that syncs state with localStorage, and the types file holds the shared types and the colour styles.

## Things I want to add later

Due dates and reminders, drag and drop ordering, custom categories, a light theme, and syncing across devices.

## About me

I am Abdul Wasay, a Foundation University student interested in software development, web technologies and artificial intelligence. You can find me on GitHub as wasayiqb, or email me at wasayiqb@gmail.com.
