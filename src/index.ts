import * as crypto from "crypto";

const ALGORITHM = "aes-256-ecb";
const KEY_LENGTH = 32; // 256 bits

/**
 * Generate AES-256 key
 */
export function generateKey(): Buffer {
    return crypto.randomBytes(KEY_LENGTH);
}

/**
 * Encrypt plaintext using AES-256-ECB
 */
export function encryptECB(
    plaintext: string,
    key: Buffer
): string {

    const cipher = crypto.createCipheriv(
        ALGORITHM,
        key,
        null // ECB does not use IV
    );

    // PKCS7 padding is enabled by default
    let encrypted = cipher.update(
        plaintext,
        "utf8",
        "hex"
    );

    encrypted += cipher.final("hex");

    return encrypted;
}

/**
 * Decrypt ciphertext using AES-256-ECB
 */
export function decryptECB(
    ciphertextHex: string,
    key: Buffer
): string {

    const decipher = crypto.createDecipheriv(
        ALGORITHM,
        key,
        null
    );

    let decrypted = decipher.update(
        ciphertextHex,
        "hex",
        "utf8"
    );

    decrypted += decipher.final("utf8");

    return decrypted;
}