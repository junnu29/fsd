# Experiment 7: Create MongoDB Database and Collection

Create a MongoDB database named `studentDB` and a collection named `students`.

## Requirements

- MongoDB Community Server running locally, or a MongoDB Atlas connection string.
- Node.js and npm.

## Run with local MongoDB

```bash
npm install
npm start
```

By default, the script connects to `mongodb://127.0.0.1:27017`.

## Run with MongoDB Atlas

Set the `MONGO_URI` environment variable to your Atlas connection string, then run `npm start`.

PowerShell:

```powershell
$env:MONGO_URI="your-mongodb-connection-string"
npm start
```

The script creates the `students` collection if it does not already exist. It is safe to run again without recreating an existing collection.
