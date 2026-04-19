# express sequelize project

## description
this is a simple backend project using express and sequelize

the project has two models:
- author
- book

relationship:
one author can have many books
each book belongs to one author

## setup
1. install packages:
npm install

2. run migrations:
npx sequelize-cli db:migrate

3. run project:
npm run dev

## endpoints

authors:
- POST /authors
- GET /authors
- GET /authors/:id
- PUT /authors/:id
- DELETE /authors/:id

books:
- POST /books
- GET /books
- GET /books/:id
- PUT /books/:id
- DELETE /books/:id

## example

create author:
{
  "name": "deaa",
  "email": "deaa@test.com"
}

create book:
{
  "title": "basics",
  "price": 20,
  "authorId": 1
}
