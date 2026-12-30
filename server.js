require('dotenv').config()
const express = require('express');
const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(`Request Method: ${req.method}`)
    console.log(`Request URL: ${req.url}`)
    next()
})

const validateUser = (req, res, next) => {
    const { id, name, age } = req.body || {};
    if (!id || !name || age == null) {
        return res.status(400).json({
            message: 'Please provide all required fields'
        })
    }
    next()
}

let users = []
app.post('/users', validateUser, (req, res) => {
    const user = req.body;
    const existID = users.some(u => u.id === user.id)
    if (existID) {
        res.status(409).json({
            message: 'Please use a unique ID'
        })
    } else {
        users.push(user);
        res.status(201).json({
            message: 'User Created Successfully',
            user
        })
    }
});

app.get('/users', (req, res) => {
    if (users.length === 0) {
        res.status(404).json({
            message: 'No User Exists'
        })
    } else {
        res.status(200).json({
            message: 'User fetched',
            users
        })
    }
});

app.get('/users/:id', (req, res, next) => {
    const id = req.params.id;
    const user = users.find(user => user.id === Number(id));
    if (user) {
        res.status(200).json({
            message: 'User Fetched Successfully',
            user
        });
    } else {
        res.status(404).json({
            message: 'User not found'
        });
    };
});

app.put('/users/:id', validateUser, (req, res) => {
    const id = req.params.id;
    const updatedUser = req.body;
    const index = users.findIndex(user => user.id === Number(id));
    const existID = users.some(u => u.id === updatedUser.id && u.id !== Number(id))
    if (index === -1) {
        res.status(404).json({
            message: 'User Not Found'
        })
    } else if (existID) {
        res.status(409).json({
            message: 'Please use a unique ID'
        })
    } else if (!existID) {
        users[index] = updatedUser
        res.status(200).json({
            message: 'User Updated Successfully',
            user: users[index]
        })
    }
});

app.delete('/users/:id', (req, res) => {
    const id = req.params.id;
    const index = users.findIndex(user => user.id === Number(id));
    if (index === -1) {
        res.status(404).json({
            message: 'User Not Found'
        })
    } else {
        const deleteUser = users.splice(index, 1)
        res.status(200).json({
            message: 'User Deleted Successfully',
            user: deleteUser[0]
        })
    }
});

app.get('/test-error', (req, res, next) => {
    if (user) {
        res.status(200).json({
            message: 'User fetched successfully',
            user
        })
    } else {
        const error = new Error('User Not Found')
        error.statusCode = 404;
        return next(error)
    }
})

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    console.log(err.message)
    res.status(statusCode).json({
        message: err.message
    })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is Running on PORT ${PORT}`);
});