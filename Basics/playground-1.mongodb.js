
// Select the database to use.
use('RIT_College_DB');

// Insert a few documents into the Courses collection.
db.getCollection('Courses').insertMany([
  { "name" : "Python",
    "Price" : 2000,
    "Instructor" : "Alice"
  },

  { "name" : "PHP",
    "Price" : 3000,
    "Instructor" : "Raha"
  },

  { "name" : "C",
    "Price" : 2000,
    "Instructor" : "Bob"
  },

  { "name" : "CPP",
    "Price" : 4000,
    "Instructor" : "Abdam"
  },

  { "name" : "Javascript",
    "Price" : 3000,
    "Instructor" : "Harry"
  },

  { "name" : "Java",
    "Price" : 5000,
    "Instructor" : "Charlie"
  },

]);

// Print a message to the output window.
console.log(`Done Inserting Data`);

