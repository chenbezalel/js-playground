// TypeScript basics, with a small library app.
//
// Run:   node week-03/03-ts-basics.ts
// Check: npx.cmd tsc   (settings in tsconfig.json, checks all week-03 files)
//
// Try it: remove the "//" from a line marked "TRY", run the check, read the error.

// 1. Basic (primitive) types
let title: string = 'Matilda';
let pages: number = 240;
let isAvailable: boolean = true;

// Usually you do NOT write them: TypeScript infers the type from the value.
let author = 'Roald Dahl'; // inferred: string
// author = 42; // TRY

// 2. Arrays
const ratings: number[] = [5, 4, 5];
// ratings.push('great'); // TRY

// 3. Object types with a type alias (a name for a type)
type Book = {
  id: number;
  title: string;
  pages: number;
  subtitle?: string; // optional: may be missing (then it is undefined)
};

const book1: Book = { id: 1, title: 'Matilda', pages: 240 };
// const book2: Book = { id: 2, title: 'The BFG' }; // TRY

// 4. Literal types + union: only these exact strings are allowed
type Status = 'available' | 'borrowed' | 'lost';

let bookStatus: Status = 'available';
// bookStatus = 'stolen'; // TRY

// 5. Function types: parameters and return type
function describe(book: Book): string {
  return `${book.title} (${book.pages} pages)`;
}

console.log(describe(book1));

// An arrow function with types
const isLong = (book: Book): boolean => book.pages > 300;

console.log(isLong(book1));

// 6. interface: another way to describe an object shape
interface Member {
  name: string;
  borrowed: Book[];
}

const dana: Member = { name: 'Dana', borrowed: [book1] };

console.log(dana.borrowed.length, title, pages, isAvailable, author, ratings, bookStatus);
