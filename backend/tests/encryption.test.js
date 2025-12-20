require("dotenv").config();
const { encrypt, decrypt } = require("../utils/encryption");

describe("Encryption & Decryption Tests", () => {
  const testCases = [
    "123412341234",          // valid Aadhaar
    "000000000000",          // edge case: all zeros
    "999999999999",          // edge case: all nines
    "111122223333",          // repeating pattern
    "987654321098",          // random digits
  ];

  testCases.forEach((value) => {

  test("encrypt -> decrypt returns original text", () => {
    const text = "123412341234";
    const encrypted = encrypt(text);
    const decrypted = decrypt(encrypted);
    expect(decrypted).toBe(text);
  });

  });

  testCases.forEach((value) => {
      test("encrypted value should not equal original", () => {
          const text = "123412341234";
          const encrypted = encrypt(text);
          expect(encrypted).not.toBe(text);
      });
  });
 
  testCases.forEach((value) => {
      test("different inputs produce different encrypted values", () => {
          const a = encrypt("111111111111");
          const b = encrypt("222222222222");
          expect(a).not.toBe(b);
      });
  });
  

});
