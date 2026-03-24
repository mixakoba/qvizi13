const express=require('express');
const app=express();
const port=3000

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10 },
    { id: 2, title: "1984", author: "George Orwell", price: 15 },
    { id: 3, title: "To Kill a Mockingbird", author: "HarperLee", price: 12 },
    { id: 4, title: "Moby Dick", author: "Herman Melville", price: 20 },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 8 }
];

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})

app.get('/', (req, res) => {
    res.send("მოგესალმებით წიგნების მაღაზიაში!");
})

app.get('/api/books',(req, res) => {
    const { maxPrice } = req.query;
    if (maxPrice){
        const filteredBooks=books.filter(book => book.price <= Number(maxPrice));
        return res.json(filteredBooks);
    }
    res.json(books);
})

app.get('/api/books/:id', (req, res) => {
    const userId=Number(req.params.id);

    const book=books.find((book) => book.id === userId)

    if (!book) {
        res.status(404).json({ "message":"წიგნი ვერ მოიძებნა" });
    }

    res.json(book);
})