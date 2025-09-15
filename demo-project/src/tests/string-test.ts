function testStringFunctions() {
  const str = "Hello, World!";
  const str2 = " TypeScript";
  console.log(str.toUpperCase());
  console.log(str.charAt(7));
  console.log(str.split(","));
  console.log(str.concat(str2));
  console.log(str.includes("World"));
  console.log(str.replace("World", "TypeScript"));
  console.log(str.slice(0, 5));
  console.log(str.trim());
  console.log(str.slice(7, 12));
  const child = str.substring(0);
  console.log(child);
  console.log(str);
  const pad = str.padStart(20, "*");
  console.log(pad);
  console.log(str);
  str.split("").forEach((char) => console.log(char));
}
function testStringSearch() {
  const str = "Hello, World!";
  console.log(str.indexOf("World"));
  console.log(str.lastIndexOf("o"));
  console.log(str.includes("Hello"));
  console.log(str.search("World"));
  console.log(str.match(/o/g));
  console.log(str.startsWith("Hello"));
  console.log(str.endsWith("!"));

}
function testRegex() {
  const str = "The quick brown fox jumps over the lazy dog.";
  const str2 = "My card number is 1234-5678-9012.";
  const regex = /the/gi;
  const pattern = /\d{4}-\d{4}-\d{4}/;
  console.log(str.match(regex));
  console.log(regex.test(str));
  console.log(pattern.test("My card number is 1234-5678-9012."));
  console.log(str2.match(pattern));
  console.log(str2.search(pattern));
}


export { testStringFunctions, testStringSearch, testRegex };