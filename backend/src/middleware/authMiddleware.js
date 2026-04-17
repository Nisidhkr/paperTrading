import { verifySessionToken } from "../services/authService.js";

function readBearerToken(req) {
  const authorization = req.headers.authorization || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return null;
  }

  return token;
}

export async function protect(req, _res, next) {
  try {
    const token = readBearerToken(req);

    if (!token) {
      const error = new Error("Bearer token is required.");
      error.statusCode = 401;
      error.code = "AUTH_TOKEN_REQUIRED";
      throw error;
    }

    req.user = await verifySessionToken(token);
    next();
  } catch (error) {
    next(error);
  }
}
