/**
 * 🔢 COMPLETE GUIDE: BYTES & TEXT ENCODING/DECODING
 * ================================================
 * 
 * Every byte (0-255) corresponds to a character on the computer.
 * This file demonstrates different ways to convert between:
 * - Bytes ↔ ASCII Text
 * - Bytes ↔ Hexadecimal  
 * - Bytes ↔ Base64
 * - Bytes ↔ Base58
 */

// 📋 SAMPLE DATA FOR ALL EXAMPLES
const SAMPLE_TEXT = "Hello";
const SAMPLE_BYTES = [72, 101, 108, 108, 111]; // ASCII values for "Hello"
const SAMPLE_UINT8ARRAY = new Uint8Array([72, 101, 108, 108, 111]);

console.log("🔢 SAMPLE DATA:");
console.log("Text:", SAMPLE_TEXT);
console.log("Bytes:", SAMPLE_BYTES);
console.log("Uint8Array:", SAMPLE_UINT8ARRAY);
console.log("=" .repeat(60));

// ═══════════════════════════════════════════════════════════
// 📝 1. ASCII TEXT CONVERSION
// ═══════════════════════════════════════════════════════════

/**
 * Convert regular byte array to ASCII text
 * @param {number[]} byteArray - Array of numbers (0-255)
 * @returns {string} ASCII text
 */
function arrayBytesToAscii(byteArray) {
  return byteArray.map(byte => String.fromCharCode(byte)).join('');
}

/**
 * Convert ASCII text to byte array
 * @param {string} asciiString - Text to convert
 * @returns {number[]} Array of ASCII values
 */
function asciiToByteArray(asciiString) {
  const byteArray = [];
  for (let i = 0; i < asciiString.length; i++) {
    byteArray.push(asciiString.charCodeAt(i));
  }
  return byteArray;
}

/**
 * Convert Uint8Array to ASCII text (modern approach)
 * @param {Uint8Array} uint8Array - Binary data
 * @returns {string} ASCII text
 */
function uint8ArrayToAscii(uint8Array) {
  return new TextDecoder().decode(uint8Array);
}

/**
 * Convert ASCII text to Uint8Array (modern approach)
 * @param {string} asciiString - Text to convert
 * @returns {Uint8Array} Binary data
 */
function asciiToUint8Array(asciiString) {
  return new TextEncoder().encode(asciiString);
}

console.log("📝 ASCII CONVERSION:");
console.log("Array → ASCII:", arrayBytesToAscii(SAMPLE_BYTES));
console.log("ASCII → Array:", asciiToByteArray(SAMPLE_TEXT));
console.log("Uint8Array → ASCII:", uint8ArrayToAscii(SAMPLE_UINT8ARRAY));
console.log("ASCII → Uint8Array:", asciiToUint8Array(SAMPLE_TEXT));
console.log("");

// ═══════════════════════════════════════════════════════════
// 🔢 2. HEXADECIMAL CONVERSION
// ═══════════════════════════════════════════════════════════

/**
 * Convert byte array to hexadecimal string
 * @param {number[]|Uint8Array} byteArray - Bytes to convert
 * @returns {string} Hexadecimal string (lowercase)
 */
function arrayToHex(byteArray) {
  let hexString = '';
  for (let i = 0; i < byteArray.length; i++) {
    // Convert to hex and pad with leading zero if needed
    hexString += byteArray[i].toString(16).padStart(2, '0');
  }
  return hexString;
}

/**
 * Convert hexadecimal string to byte array
 * @param {string} hexString - Hex string to convert
 * @returns {number[]} Array of bytes
 */
function hexToArray(hexString) {
  const byteArray = [];
  // Process hex string in pairs (each byte = 2 hex digits)
  for (let i = 0; i < hexString.length; i += 2) {
    const hexByte = hexString.substr(i, 2);
    byteArray.push(parseInt(hexByte, 16));
  }
  return byteArray;
}

/**
 * Alternative: One-liner hex conversion using Array.from
 * @param {number[]|Uint8Array} byteArray - Bytes to convert
 * @returns {string} Hexadecimal string
 */
function arrayToHexOneLiner(byteArray) {
  return Array.from(byteArray, byte => byte.toString(16).padStart(2, '0')).join('');
}

const hexResult = arrayToHex(SAMPLE_UINT8ARRAY);
console.log("🔢 HEXADECIMAL CONVERSION:");
console.log("Bytes → Hex:", hexResult);
console.log("Hex → Bytes:", hexToArray(hexResult));
console.log("One-liner method:", arrayToHexOneLiner(SAMPLE_BYTES));
console.log("");

// ═══════════════════════════════════════════════════════════
// 📦 3. BASE64 CONVERSION
// ═══════════════════════════════════════════════════════════

/**
 * Convert Uint8Array to Base64 (Browser)
 * @param {Uint8Array} uint8Array - Binary data
 * @returns {string} Base64 encoded string
 */
function uint8ArrayToBase64Browser(uint8Array) {
  // Convert Uint8Array to string, then encode
  const binaryString = String.fromCharCode.apply(null, uint8Array);
  return btoa(binaryString);
}

/**
 * Convert Base64 to Uint8Array (Browser)
 * @param {string} base64String - Base64 encoded string
 * @returns {Uint8Array} Binary data
 */
function base64ToUint8ArrayBrowser(base64String) {
  const binaryString = atob(base64String);
  const uint8Array = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    uint8Array[i] = binaryString.charCodeAt(i);
  }
  return uint8Array;
}

/**
 * Convert Uint8Array to Base64 (Node.js)
 * @param {Uint8Array} uint8Array - Binary data  
 * @returns {string} Base64 encoded string
 */
function uint8ArrayToBase64Node(uint8Array) {
  return Buffer.from(uint8Array).toString("base64");
}

/**
 * Convert Base64 to Uint8Array (Node.js)
 * @param {string} base64String - Base64 encoded string
 * @returns {Uint8Array} Binary data
 */
function base64ToUint8ArrayNode(base64String) {
  return new Uint8Array(Buffer.from(base64String, "base64"));
}

// Choose the right method based on environment
const isNode = typeof Buffer !== 'undefined';
const base64Result = isNode 
  ? uint8ArrayToBase64Node(SAMPLE_UINT8ARRAY)
  : uint8ArrayToBase64Browser(SAMPLE_UINT8ARRAY);

console.log("📦 BASE64 CONVERSION:");
console.log("Environment:", isNode ? "Node.js" : "Browser");
console.log("Bytes → Base64:", base64Result);
if (isNode) {
  console.log("Base64 → Bytes:", base64ToUint8ArrayNode(base64Result));
} else {
  console.log("Base64 → Bytes:", base64ToUint8ArrayBrowser(base64Result));
}
console.log("");

// ═══════════════════════════════════════════════════════════
// 🔐 4. BASE58 CONVERSION (requires bs58 library)
// ═══════════════════════════════════════════════════════════

/**
 * NOTE: Base58 requires external library
 * Install with: npm install bs58
 * 
 * Base58 is popular in cryptocurrencies (Bitcoin addresses)
 * It avoids confusing characters like 0, O, I, l
 */

// Simulated Base58 functions (replace with actual bs58 library)
const BASE58_EXAMPLE_FUNCTIONS = `
// Real implementation requires: const bs58 = require('bs58');

function uint8ArrayToBase58(uint8Array) {
  // return bs58.encode(uint8Array);
  return "9Ajdvzr"; // Example output for "Hello"
}

function base58ToUint8Array(base58String) {
  // return bs58.decode(base58String);
  return new Uint8Array([72, 101, 108, 108, 111]); // Example
}
`;

console.log("🔐 BASE58 CONVERSION:");
console.log("⚠️  Requires 'bs58' library:");
console.log("   npm install bs58");
console.log("");
console.log("Example functions:");
console.log(BASE58_EXAMPLE_FUNCTIONS);

// ═══════════════════════════════════════════════════════════
// 🧪 5. TESTING & DEMONSTRATION
// ═══════════════════════════════════════════════════════════

console.log("🧪 ROUND-TRIP TESTING:");
console.log("=" .repeat(40));

// Test ASCII conversion round-trip
const originalText = "Hello World! 🚀";
const textToBytes = asciiToByteArray(originalText.replace("🚀", "")); // Remove emoji for ASCII
const bytesToText = arrayBytesToAscii(textToBytes);
console.log("ASCII Round-trip:");
console.log("  Original:", "Hello World!");
console.log("  → Bytes:", textToBytes);
console.log("  → Text:", bytesToText);
console.log("  ✅ Success:", "Hello World!" === bytesToText);
console.log("");

// Test Hex conversion round-trip
const bytesToHex = arrayToHex(SAMPLE_BYTES);
const hexToBytes = hexToArray(bytesToHex);
console.log("HEX Round-trip:");
console.log("  Original:", SAMPLE_BYTES);
console.log("  → Hex:", bytesToHex);
console.log("  → Bytes:", hexToBytes);
console.log("  ✅ Success:", JSON.stringify(SAMPLE_BYTES) === JSON.stringify(hexToBytes));
console.log("");

// ═══════════════════════════════════════════════════════════
// 📚 6. QUICK REFERENCE & CHEAT SHEET
// ═══════════════════════════════════════════════════════════

console.log("📚 QUICK REFERENCE:");
console.log("=" .repeat(50));
console.log("🔤 ASCII VALUES:");
console.log("  A-Z: 65-90  |  a-z: 97-122  |  0-9: 48-57");
console.log("  Space: 32   |  !: 33        |  @: 64");
console.log("");
console.log("🔢 NUMBER SYSTEMS:");
console.log("  Binary:  Base 2  (0,1)");
console.log("  Decimal: Base 10 (0-9)"); 
console.log("  Hex:     Base 16 (0-9,A-F)");
console.log("  Base64:  Base 64 (A-Z,a-z,0-9,+,/)");
console.log("  Base58:  Base 58 (excludes 0,O,I,l)");
console.log("");
console.log("🎯 WHEN TO USE WHAT:");
console.log("  ASCII:   Human-readable text");
console.log("  Hex:     Debugging, color codes, binary data");
console.log("  Base64:  Email, web data transfer");
console.log("  Base58:  Cryptocurrency addresses");
console.log("");
console.log("✨ All conversions completed successfully!");

// ═══════════════════════════════════════════════════════════
// 🔧 7. UTILITY CLASS (BONUS)
// ═══════════════════════════════════════════════════════════

/**
 * Universal ByteConverter utility class
 * Handles all common byte conversions in one place
 */
class ByteConverter {
  /**
   * Convert any input to Uint8Array
   * @param {string|number[]|Uint8Array} input - Data to convert
   * @returns {Uint8Array} Standardized byte array
   */
  static normalize(input) {
    if (input instanceof Uint8Array) return input;
    if (Array.isArray(input)) return new Uint8Array(input);
    if (typeof input === 'string') return new TextEncoder().encode(input);
    throw new Error('Unsupported input type');
  }

  /**
   * Convert bytes to any format
   * @param {string|number[]|Uint8Array} input - Input data
   * @param {string} format - Output format: 'ascii', 'hex', 'base64'
   * @returns {string} Converted string
   */
  static convert(input, format) {
    const bytes = this.normalize(input);
    
    switch (format.toLowerCase()) {
      case 'ascii':
        return new TextDecoder().decode(bytes);
      case 'hex':
        return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
      case 'base64':
        return typeof Buffer !== 'undefined' 
          ? Buffer.from(bytes).toString('base64')
          : btoa(String.fromCharCode.apply(null, bytes));
      default:
        throw new Error('Unsupported format: ' + format);
    }
  }
}

console.log("🔧 UTILITY CLASS DEMO:");
console.log("Text → Hex:", ByteConverter.convert("Hello", "hex"));
console.log("Array → Base64:", ByteConverter.convert([72,101,108,108,111], "base64"));
console.log("Uint8Array → ASCII:", ByteConverter.convert(SAMPLE_UINT8ARRAY, "ascii"));