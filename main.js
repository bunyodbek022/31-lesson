import {Pool} from "pg"
const pool = new Pool(
    {
        host: 'localhost',
        user: 'postgres',
        port: 5432,
        database: 'db'
    }
)

// const createUsers =  await pool.query(
//     `CREATE TABLE IF NOT EXISTS users(
//     id SERIAL PRIMARY KEY,
//     first_name VARCHAR(50) NOT NULL,
//     last_name VARCHAR(50) NOT NULL,
//     email VARCHAR(100) UNIQUE,
//     password VARCHAR(50) NOT NULL,
//     phone_number VARCHAR(50) NOT NULL);`)
// console.log("yaratildi")   
// const insertUsers = await pool.query(  `
//     INSERT INTO users(first_name, last_name, email, password, phone_number)
//     VALUES
//   ('Ali', 'Valiyev', 'ali@example.com', '12345', '+998901234567'),
//   ('Hasan', 'Karimov', 'hasan@example.com', 'hasanpass', '+998901112233'),
//   ('Jasur', 'Rahmonov', 'jasur@example.com', 'jasurpass', '+998909876543'),
//   ('Umid', 'Sodiqov', 'umid@example.com', 'umidpass', '+998971234567'),
//   ('Dilorom', 'Eshmatova', 'dilorom@example.com', 'dilorompass', '+998933445566');`
//     )

// const allUsers = await pool.query(
//     `SELECT * FROM users;`
// )

console.log(allUsers.rows)

// const createPosts = await pool.query(
//     `CREATE Table if NOT EXISTS posts(
//     id SERIAL PRIMARY KEY,
//     title VARCHAR(100) NOT NUll,
//     content TEXT,
//     slug VARCHAR(100) NOT NULL UNIQUE,
//     user_id INT REFERENCES users(id)
// );`
// )

// const insertPosts = await pool.query(
//     `
//     INSERT INTO posts (title, content, slug, user_id) VALUES
// ('My First Post', 'This is the content of the first post.', 'my-first-post', 1),
// ('Learning SQL', 'SQL is very useful for database management.', 'learning-sql', 2),
// ('Node.js Basics', 'Node.js allows JavaScript to run on the server.', 'nodejs-basics', 1),
// ('RESTful API Guide', 'How to build RESTful APIs with Express.', 'restful-api-guide', 3),
// ('PostgreSQL Tips', 'Some tips for working with PostgreSQL.', 'postgresql-tips', 2),
// ('Frontend vs Backend', 'Differences between frontend and backend development.', 'frontend-vs-backend', 1),
// ('Async/Await in JS', 'Using async/await makes asynchronous code easier.', 'async-await-js', 2),
// ('JavaScript Tricks', 'Some useful JavaScript tricks and tips.', 'javascript-tricks', 3),
// ('CSS Flexbox', 'Guide to CSS Flexbox layout.', 'css-flexbox', 1),
// ('Learning React', 'Basics of React and component-based development.', 'learning-react', 2);
//     `
// );
// const allPosts = await pool.query(
//     `
//     SELECT * FROM posts;
//     `
// )

 console.log(allPosts.rows)


// const createComments = await pool.query(
//     `CREATE Table if not EXISTS comments(
//     id SERIAL PRIMARY KEY,
//     content VARCHAR(250) NOT NULL,
//     post_id INT REFERENCES posts(id) NOT NULL,
//     user_id INT REFERENCES users(id) NOT NULL,
//     creat_at TIMESTAMP DEFAULT NOW()
// );`
// )

// const insertComments = await pool.query(
//     `INSERT INTO comments (content, post_id, user_id)
// VALUES
// ('Bu juda foydali post!', 1, 2),
// ('Rahmat, qiziqarli edi', 1, 3),
// ('Yana shu mavzuda yozsangiz yaxshi bo''lardi', 2, 1);
// `
// );

const allcomments = await pool.query(
    `SELECT * from comments;`
)

console.log(allcomments.rows)
