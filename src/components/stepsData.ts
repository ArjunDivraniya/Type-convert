export const STEPS = [
  {
    title: 'Step 1: Create Object',
    code: `const user = {
  name: "Arjun",
  email: "arjun@gmail.com",
  age: 21
};`,
    explanation:
      'A JavaScript object is created in memory. Objects contain key-value pairs and cannot be sent directly over the network.',
    keyPoint: '❌ Objects cannot be transmitted over HTTP',
  },
  {
    title: 'Step 2: Object → JSON String',
    code: `const jsonString = JSON.stringify(user);
console.log(jsonString);
// "{"name":"Arjun","email":"arjun@gmail.com","age":21}"`,
    explanation: 'JSON.stringify() converts the object to a text string. JSON is language-independent and network-safe.',
    keyPoint: '✅ JSON is platform-independent format',
  },
  {
    title: 'Step 3: String → Buffer (Bytes)',
    code: `const buffer = new TextEncoder().encode(jsonString);
console.log(buffer);
// Uint8Array [123, 34, 110, 97, 109, 101, ...]`,
    explanation:
      'The string is converted to bytes. Networks only understand binary data. Each character becomes one or more bytes.',
    keyPoint: '✅ Network transmits bytes only',
  },
  {
    title: 'Step 4: Network Transfer',
    code: `// Simulated network pipeline
fetch('/api/data', {
  method: 'POST',
  body: JSON.stringify(user),
  headers: { 'Content-Type': 'application/json' }
});`,
    explanation:
      'The bytes travel through the internet from frontend server to backend server through the network pipeline.',
    keyPoint: '🌐 Data travels as bytes over HTTP',
  },
  {
    title: 'Step 5: Buffer → String (Backend)',
    code: `const receivedString = new TextDecoder().decode(buffer);
console.log(receivedString);
// "{"name":"Arjun","email":"arjun@gmail.com","age":21}"`,
    explanation: 'The backend receives bytes and converts them back to a string using TextDecoder.',
    keyPoint: '✅ Backend reverses encoding',
  },
  {
    title: 'Step 6: String → Object',
    code: `const receivedObject = JSON.parse(receivedString);
console.log(receivedObject);
// { name: "Arjun", email: "arjun@gmail.com", age: 21 }`,
    explanation:
      'JSON.parse() reconstructs the original object from the string. The backend can now work with the data as an object.',
    keyPoint: '✅ Object restored on backend',
  },
];
