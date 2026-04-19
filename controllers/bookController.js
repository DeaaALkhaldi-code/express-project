const { Book, Author } = require('../models');

exports.createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    res.json(newBook);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll({
      include: [{ model: Author, as: 'author' }]
    });
    res.json(books);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [{ model: Author, as: 'author' }]
    });

    if (!book) {
      return res.json({ message: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.json({ message: 'Book not found' });
    }

    await book.update(req.body);
    res.json(book);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.json({ message: 'Book not found' });
    }

    await book.destroy();
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.json({ error: error.message });
  }
};