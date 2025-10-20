export function validateSuccessToken(token, expirationMinutes = 2) {
  if (!token || !token.startsWith("success_")) {
    return false;
  }

  const tokenParts = token.split("_");
  if (tokenParts.length !== 3 || tokenParts[0] !== "success") {
    return false;
  }

  const tokenTimestamp = parseInt(tokenParts[1]);
  if (isNaN(tokenTimestamp)) {
    return false;
  }

  const currentTime = Date.now();
  const tokenAge = currentTime - tokenTimestamp;
  const expirationTime = expirationMinutes * 60 * 1000;

  return tokenAge <= expirationTime;
}
