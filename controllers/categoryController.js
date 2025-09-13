const database = require('../services/database')

exports.getAllCategories = async (req, res) => {
    try {
        const result = await database.pool.query('SELECT * FROM category')
        return res.status(200).json(result.rows)
    } catch (error) {
        return res.status(500).json(error)
    }
}

exports.createCategory = async (req,res) => {
    try {
        if (!req.body.name) {
            return res.status(400).json({error: 'Name is required'})
        }

        const existsResult = await database.pool.query({
            text: 'SELECT EXISTS (SELECT * FROM category WHERE name = $1)',
            values: [req.body.name]
        })
        if (existsResult.rows[0].exists) return res.status(400).json({error: 'Category with this name already exists'})

        const query = {
            text: 'INSERT INTO category (name) VALUES ($1) RETURNING *',
            values: [req.body.name]
        }
        const result = await database.pool.query(query)
        return res.status(201).json(result.rows[0])
    } catch (error) {
        return res.status(500).json(error)
    }
}

exports.updateCategory = async (req,res) => {
    try {
        if (!req.body.name) {
            return res.status(400).json({error: 'Name is required'})
        }

        const query = {
            text: 'UPDATE category SET name = $1, updated_date = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            values: [req.body.name, req.params.id]
        }
        const result = await database.pool.query(query)

        if (result.rowCount == 0) return res.status(404).json({error: 'Category with this ID does not exist'})
        return res.status(200).json(result.rows[0])
    } catch (error) {
        return res.status(500).json(error)
    }
}

exports.deleteCategory = async (req,res) => {
    try {
        const countResult = await database.pool.query({
            text: 'SELECT COUNT(*) FROM product WHERE category_id = $1',
            values: [req.params.id]
        })
        if (parseInt(countResult.rows[0].count) > 0) return res.status(409).json({error: 'Cannot delete category with assigned products'})

        const result = await database.pool.query({
            text: 'DELETE FROM category WHERE id = $1',
            values: [req.params.id]
        })
        if (result.rowCount == 0) return res.status(404).json({error: 'Category with this ID does not exist'})
        return res.status(204)
    } catch (error) {
        return res.status(500).json(error)
    }
}