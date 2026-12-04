import "dotenv/config";
const secret = process.env.JWT_SECRET;
if (!secret) throw Error(
"JWT_SECRET ausente");
export const auth = {
secret, expiresIn: "1h"
};