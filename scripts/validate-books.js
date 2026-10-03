import { BOOKS } from '../src/data/books.js';

function isValidISBN13(isbn) {
  if (!isbn || typeof isbn !== 'string') return false;
  const clean = isbn.replace(/[^0-9]/g, '');
  if (clean.length !== 13) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(clean[i], 10) * (i % 2 === 0 ? 1 : 3);
  }
  const checksum = (10 - (sum % 10)) % 10;
  return checksum === parseInt(clean[12], 10);
}

console.log(`Validating ${BOOKS.length} books in catalog...\n`);

const seenIds = new Set();
const seenIsbns = new Set();
const errors = [];

BOOKS.forEach((book, index) => {
  const bookErrors = [];

  // Check unique ID
  if (!book.id || typeof book.id !== 'string' || book.id.trim() === '') {
    bookErrors.push('Missing or empty "id"');
  } else if (seenIds.has(book.id)) {
    bookErrors.push(`Duplicate id "${book.id}"`);
  } else {
    seenIds.add(book.id);
  }

  // Check valid 13-digit ISBN
  if (!book.isbn || typeof book.isbn !== 'string') {
    bookErrors.push('Missing "isbn"');
  } else if (!/^\d{13}$/.test(book.isbn)) {
    bookErrors.push(`ISBN "${book.isbn}" is not a 13-digit numeric string`);
  } else if (!isValidISBN13(book.isbn)) {
    bookErrors.push(`ISBN "${book.isbn}" failed ISBN-13 checksum verification`);
  } else if (seenIsbns.has(book.isbn)) {
    bookErrors.push(`Duplicate ISBN "${book.isbn}"`);
  } else {
    seenIsbns.add(book.isbn);
  }

  // Check non-empty title
  if (!book.title || typeof book.title !== 'string' || book.title.trim() === '') {
    bookErrors.push('Missing or empty "title"');
  }

  // Check non-empty author
  if (!book.author || typeof book.author !== 'string' || book.author.trim() === '') {
    bookErrors.push('Missing or empty "author"');
  }

  // Check price > 0
  if (typeof book.price !== 'number' || isNaN(book.price) || book.price <= 0) {
    bookErrors.push(`Invalid price "${book.price}" (must be a number > 0)`);
  }

  // Check coverUrl
  if (!book.coverUrl || !book.coverUrl.startsWith('https://covers.openlibrary.org/b/isbn/')) {
    bookErrors.push(`Invalid coverUrl "${book.coverUrl}" (must be Open Library ISBN URL)`);
  }

  if (bookErrors.length > 0) {
    errors.push({
      index: index + 1,
      id: book.id || `unknown-${index}`,
      title: book.title || 'Untitled',
      author: book.author || 'Unknown',
      errors: bookErrors,
    });
  }
});

if (errors.length > 0) {
  console.error(`❌ Validation FAILED with ${errors.length} offending entry/entries:\n`);
  errors.forEach((err) => {
    console.error(`Entry #${err.index} [ID: ${err.id}] "${err.title}" by ${err.author}:`);
    err.errors.forEach((e) => console.error(`  - ${e}`));
    console.error('');
  });
  process.exit(1);
} else {
  console.log(`✅ All ${BOOKS.length} books passed validation successfully!`);
  console.log('  ✓ All IDs are unique');
  console.log('  ✓ All ISBNs are unique, 13 digits, and checksum-verified');
  console.log('  ✓ All titles and authors are non-empty');
  console.log('  ✓ All prices are greater than 0');
  console.log('  ✓ All cover URLs are Open Library ISBN endpoints');
  process.exit(0);
}
