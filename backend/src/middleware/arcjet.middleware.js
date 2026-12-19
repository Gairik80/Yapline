import aj from "../lib/arcjet.js";
import { isSpoofedBot } from "@arcjet/inspect";

export const arcjetProtection = async (req, res, next) => {
    try {
        const decision = await aj.protect(req);

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                res.status(429).json({ error: "Too Many Requests. Please Try Again Later." });
            } else if (decision.reason.isBot()) {
                res.status(403).json({ error: "Forbidden for Bots to enter this Domain" });
            } else {
                return res.status(403).json({ error: "Access denied by Security Policy." });
            }
        }

        //Check for Spoofed Bots
        if (decision.results.some(isSpoofedBot)) {
            return res.status(403).json({ error: "Access denied for Spoofed Bots" });
        }

        next();
    } catch (error) {
        console.error("Error during Arcjet protection:", error.message);
        res.status(500).json({ message: "Server error" });
        next();
    }

}