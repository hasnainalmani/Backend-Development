require('dotenv').config()
const express = require('express');
const app = express();

app.use(express.json());

let users = []
app.post('/users', (req, res) => {
    const user = req.body;
    users.push(user);
    res.status(201).json({
        message: 'User Created Successfully',
        user
    });
});

app.get('/users', (req, res) => {
    res.status(200).json({
        message: 'User fetched',
        users
    });
});

app.get('/users/:id', (req, res) => {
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

app.put('/users/:id', (req, res) => {
    const id = req.params.id;
    const updatedUser = req.body;
    const index = users.findIndex(user => user.id === Number(id));
    if(index === -1){
        res.status(404).json({
            message: 'User Not Found'
        })
    } else{
        users[index] = updatedUser;
        res.status(200).json({
            message: 'User Updated Successfully',
            user: users[index]
        })
    }
});

app.delete('/users/:id', (req, res) => {
    const id = req.params.id;
    const index = users.findIndex(user => user.id === Number(id));
    if (index === -1){
        res.status(404).json({
            message: 'User Not Found'
        })
    } else{
        const deleteUser = users.splice(index, 1)
        res.status(200).json({
            message: 'User Deleted Successfully',
            user: deleteUser[0]
        })
    }
});

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is Running on PORT ${PORT}`);
});