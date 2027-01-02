import { rateLimit, ipKeyGenerator, MemoryStore } from 'express-rate-limit';

const MINUTE = 60 * 1000;

// Counts are kept in memory, so they reset on restart and aren't shared between servers.
// Running more than one server needs a shared store such as Redis
const stores = [];

const createLimiter = (options) => {
    const store = new MemoryStore();
    stores.push(store);
    return rateLimit({
        store,
        standardHeaders: true,
        legacyHeaders: false,
        message: { error: 'Too many attempts. Please wait a while and try again.', code: 'RATE_LIMITED' },
        ...options,
    });
};

const ipKey = (req) => ipKeyGenerator(req.ip);

// Matches how the user model stores emails, so changing the capitals doesn't get around a limit
const emailKey = (req) => {
    const email = req.body?.email;
    return typeof email === 'string' ? email.trim().toLowerCase() : '';
};

// Only wrong passwords count. An unverified account (403) had the right password
const failedLoginsOnly = {
    windowMs: 15 * MINUTE,
    skipSuccessfulRequests: true,
    requestWasSuccessful: (req, res) => res.statusCode < 400 || res.statusCode === 403,
};

export const loginLimiter = [
    // Guessing many accounts' passwords from one place
    createLimiter({ ...failedLoginsOnly, limit: 50 }),
    // Guessing one account's password. Includes the IP so nobody can lock the real owner out
    createLimiter({ ...failedLoginsOnly, limit: 10, keyGenerator: (req) => `${ipKey(req)}|${emailKey(req)}` }),
];

export const registerLimiter = createLimiter({ windowMs: 60 * MINUTE, limit: 20 });

// Routes that email whichever address they're given
const createEmailLimiter = () => [
    createLimiter({ windowMs: 60 * MINUTE, limit: 20 }),
    // Per address whatever the IP, so an inbox can't be flooded from several places
    createLimiter({ windowMs: 60 * MINUTE, limit: 5, keyGenerator: emailKey }),
];
export const forgotPasswordLimiter = createEmailLimiter();
export const resendVerificationLimiter = createEmailLimiter();

// By IP only, as the sender can type any email address they like
export const contactLimiter = createLimiter({
    windowMs: 60 * MINUTE,
    limit: 5,
    message: { error: 'Too many messages. Please wait a while and try again.', code: 'RATE_LIMITED' },
    // Mistakes in the form (400) don't count
    skipFailedRequests: true,
    requestWasSuccessful: (req, res) => res.statusCode !== 400,
});

export const resetRateLimits = () => stores.forEach((store) => store.resetAll());
