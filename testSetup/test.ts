import {
    generateKey,
    encryptECB,
    decryptECB
} from "../src/index.ts";


    console.log("=== AES-256-ECB Test ===");

    // Generate key
    const key = generateKey();

    console.log("Key (hex):", key.toString("hex"));

    const plaintext = "Hello AES ECB Mode";

    console.log("Plaintext:", plaintext);

    // Encrypt
    const encrypted = encryptECB(
        plaintext,
        key
    );

    console.log("Encrypted (hex):", encrypted);

    // Decrypt
    const decrypted = decryptECB(
        encrypted,
        key
    );

    console.log("Decrypted:", decrypted);
