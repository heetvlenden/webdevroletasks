const crypto = require("crypto");
require("dotenv").config();

const ALGORITHM = "aes-256-cbc";
const SECRET_KEY = crypto
  .createHash("sha256")
  .update(process.env.AES_SECRET)
  .digest();

const IV = Buffer.alloc(16, 0);

const isValidAadhaar = (aadhaar) => {
  return typeof aadhaar === "string" && /^\d{12}$/.test(aadhaar);
};

const encrypt = (aadhaar) => {
  if (!isValidAadhaar(aadhaar)) {
    throw new Error("Invalid Aadhaar number");
  }

  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, IV);
  let encrypted = cipher.update(aadhaar, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
};

const decrypt = (encryptedText) => {
  if (!encryptedText || typeof encryptedText !== "string") {
    throw new Error("Invalid encrypted input");
  }

  try {
    const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, IV);
    let decrypted = decipher.update(encryptedText, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch {
    throw new Error("Decryption failed");
  }
};

module.exports = { encrypt, decrypt };
