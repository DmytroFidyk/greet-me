import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import pg from 'pg';
import dotenv from 'dotenv';

const app = express();

app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

dotenv.config();

const { Client } = pg;

const client = new Client({
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './backend/uploads');
    },
    filename: (req, file, cb) => {
        cb(
            null,
            file.originalname.substring(0, file.originalname.length - 4) + '-' + Date.now() + path.extname(file.originalname)
        );
    },
});

const upload = multer({ storage });

await client.connect();

app.post('/api/birthdates', upload.single('file'), async (req, res) => {
    try {
        const { name, birthDate } = req.body;
        /*console.log("name: " , name);
        console.log("birthDate: ", birthDate);
        console.log("file: ", req.file.filename);*/

        const text = 'INSERT INTO birthdates (name, birthday, photo) VALUES ($1, $2, $3) RETURNING *';
        const values = [name, birthDate, req.file.filename]; // auto id +

        const result = await client.query(text, values);
        console.log(result.rows[0]);
        
        res.status(200).json({message: 'Saved successfully', data: {name: name, birthDate: birthDate}});
    } catch (error) {
        console.error(error);
    };
});

app.listen(3000, () => {
    console.log('Server listening on port 3000');
});