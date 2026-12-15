---
title: Setting up a MERN application
status: published
excerpt: Separate a React client from an Express API, connect MongoDB and check what happens when startup fails.
category: Database Engineering
tags: [React, Node.js, MongoDB, Fundamentals]
---

The first useful milestone for a MERN application is a page that can request one record from a local API. The browser needs a URL for that API. Only the server needs the database connection string.

## Split the project

Keep the React project under `client/` and the Express application under `server/`. Inside the server, put database setup in one module and routes in another. This gives the two processes independent dependencies and makes it easier to identify which process produced an error.

```bash
npm create vite@latest client -- --template react-ts
mkdir server
cd server
npm init -y
npm install express mongoose
```

The server example below uses a Node.js ES module. Save it as `server/index.mjs` and provide a MongoDB connection string through the server environment.

## Connect before listening

```javascript
import express from 'express'
import mongoose from 'mongoose'

const uri = process.env.MONGO_URI
if (!uri) throw new Error('Missing MONGO_URI')
await mongoose.connect(uri)

const app = express()
const Course = mongoose.model('Course', { title: String })
app.get('/api/course', async (req, res, next) => {
  try {
    const course = await Course.findOne().select('title').lean()
    if (!course) return res.status(404).json({ error: 'No course' })
    res.json(course)
  } catch (error) {
    next(error)
  }
})
app.listen(3000, '127.0.0.1')
```

Run `node index.mjs` from the server directory. Waiting for the initial connection before listening separates a startup failure from a successful query that found no records. The example reads one arbitrary document. A real course selector would need a specific identifier.

## Check each boundary

First open `http://127.0.0.1:3000/api/course` directly. An empty collection should give a 404 response with the message above. Add a sample course to the local courses collection and repeat the request.

For the React client, configure the Vite development proxy to forward `/api` to the local server. Fetch `/api/course` and check the response status before displaying the title. Keep the loading, empty and failed states distinct. Otherwise an unavailable server can look like a perfectly valid empty course list.
