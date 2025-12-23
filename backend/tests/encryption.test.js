const { encrypt } = require("../utils/encryption");
const { decrypt } = require("../utils/encryption");

describe("Aadhaar Encryption & Decryption", () => {

  const validAadhaars = [
    "123412341234",
    "999988887777",
    "111122223333",
    "555566667777",
    "000011112222"
  ];

  const invalidAadhaars = [
    "1234",
    "abcd12341234",
    "1234-1234-1234",
    "",
    null
  ];

  // 1️⃣ Encryption should not return plaintext
  validAadhaars.forEach((aadhaar) => {
    test(`encrypts aadhaar (${aadhaar}) and does not return plaintext`, () => {
      const encrypted = encrypt(aadhaar);

      expect(encrypted).toBeDefined();
      expect(typeof encrypted).toBe("string");
      expect(encrypted).not.toBe(aadhaar);
    });
  });

  // 2️⃣ Encrypt → Decrypt should return original value
  validAadhaars.forEach((aadhaar) => {
    test(`decrypts encrypted aadhaar correctly (${aadhaar})`, () => {
      const encrypted = encrypt(aadhaar);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(aadhaar);
    });
  });

  // 3️⃣ Tampered encrypted data should fail
  test("fails decryption when encrypted data is tampered", () => {
    const encrypted = encrypt(validAadhaars[0]);
    const tampered = encrypted.slice(0, -1) + "x";

    expect(() => decrypt(tampered)).toThrow();
  });

  // 4️⃣ Invalid Aadhaar formats should be rejected
  invalidAadhaars.forEach((aadhaar) => {
    test(`rejects invalid aadhaar input (${aadhaar})`, () => {
      expect(() => encrypt(aadhaar)).toThrow();
    });
  });

  // 5️⃣ Invalid encrypted input should fail decryption
  const invalidEncryptedInputs = [
    "invalid-data",
    ":::",
    "",
    null
  ];

  invalidEncryptedInputs.forEach((data) => {
    test(`fails decryption for invalid encrypted input (${data})`, () => {
      expect(() => decrypt(data)).toThrow();
    });
  });

});
