const { Author, Book } = require('../models');

exports.createAuthor = async (req, res) => {
  try {
    const newAuthor = await Author.create(req.body);
    res.json(newAuthor);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.getAllAuthors = async (req, res) => {
  try {
    const authors = await Author.findAll({
      include: [{ model: Book, as: 'books' }]
    });
    res.json(authors);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.getAuthorById = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id, {
      include: [{ model: Book, as: 'books' }]
    });

    if (!author) {
      return res.json({ message: 'Author not found' });
    }

    res.json(author);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.updateAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);

    if (!author) {
      return res.json({ message: 'Author not found' });
    }

    await author.update(req.body);
    res.json(author);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);

    if (!author) {
      return res.json({ message: 'Author not found' });
    }

    await author.destroy();
    res.json({ message: 'Author deleted' });
  } catch (error) {
    res.json({ error: error.message });
  }
};