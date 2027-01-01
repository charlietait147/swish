import mongoose from 'mongoose';
import config from './db.config.js';

const { uri } = config.db;

// Stops query operators in user input (e.g. { "$gt": "" }) from being run.
// Filters in our own code that use operators need wrapping in mongoose.trusted()
mongoose.set('sanitizeFilter', true);

export const connectDb = async () => {
    try {
        await mongoose.connect(uri), {
                useNewUrlParser: true,
                useUnifiedTopology: true,
        };
        console.log('Connected to the database');
    } catch (error) {
        console.error('Error connecting to the database: ', error.message);
    }
};