import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const pool = mysql.createPool({
  host: process.env.DB_HOST ?? 'localhost',
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'autocompletion',
  port: Number(process.env.DB_PORT ?? 3306),
  waitForConnections: true,
  connectionLimit: 10,
})

app.get('/api/videogames', async (req, res) => {
  const query = String(req.query.q ?? '').trim()

  if (!query) {
    return res.json({ prefix: [], contains: [] })
  }

  try {
    const prefixLike = `${query}%`
    const containsLike = `%${query}%`

    const [prefixRows] = await pool.query(
      `SELECT id, title, genre, platform, release_year AS year, developer
       FROM videogames
       WHERE LOWER(title) LIKE LOWER(?)
       ORDER BY title
       LIMIT 20`,
      [prefixLike],
    )

    const [containsRows] = await pool.query(
      `SELECT id, title, genre, platform, release_year AS year, developer
       FROM videogames
       WHERE LOWER(title) LIKE LOWER(?) AND LOWER(title) NOT LIKE LOWER(?)
       ORDER BY title
       LIMIT 20`,
      [containsLike, prefixLike],
    )

    return res.json({ prefix: prefixRows, contains: containsRows })
  } catch (error) {
    console.error('Erreur MySQL:', error)
    return res.status(500).json({ message: 'Erreur serveur' })
  }
})

const port = Number(process.env.PORT ?? 3001)
app.listen(port, () => {
  console.log(`API démarrée sur http://localhost:${port}`)
})
