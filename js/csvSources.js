const fileSources = [
    {
        url: 'https://raw.githubusercontent.com/aewshopping/history_books/refs/heads/main/data_csv/books-tags.csv',
        type: 'csv',
        tableName: 'books_tags'
    },
    {
        url: 'https://raw.githubusercontent.com/aewshopping/history_books/refs/heads/main/data_csv/cats.csv',
        type: 'csv',
        tableName: 'cats'
    },
    {
        url: 'https://raw.githubusercontent.com/aewshopping/history_books/refs/heads/main/data_csv/popular-history-books.csv',
        type: 'csv',
        tableName: 'popular_history_books'
    },
    {
        url: 'https://raw.githubusercontent.com/aewshopping/history_books/refs/heads/main/data_csv/tags.csv',
        type: 'csv',
        tableName: 'tags'
    },
    {
        url: 'https://raw.githubusercontent.com/aewshopping/history_books/refs/heads/main/data_tsv/quotes.tsv',
        type: 'tsv',
        tableName: 'quotes'
    }
];

export { fileSources };
