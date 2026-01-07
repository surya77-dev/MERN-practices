import { Router } from "express";
import { createUserValidationSchema } from "../utils/validationSchema.mjs";
import {validationResult, checkSchema, matchedData} from "express-validator"
import getUserIndexbyId from "../utils/middlewares.mjs"
import {users} from "../utils/constants.mjs";

const route = Router();


route.get('/api/users', (req,res) =>{{
    const {filter, value} = req.query;
    console.log(filter, value);
    if(filter && value){
        return res.status(200).send(users.filter((user) => user[filter].toLowerCase().includes(value)));
    }
    res.send(users);
}});

route.get('/api/users/:id', (req,res) =>{
    // console.log(req.params);
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg: "Bad request. Invalid Id"});
    }
    const user = users.find((userId) => userId.id === id)
        if(user){
            return res.status(200).send(user);
        }
        else{
            return res.status(404).send({msg:"user Not Found."});
        }
});

route.post('/api/users', 
    checkSchema(createUserValidationSchema),
    (req,res) => {
    const result = validationResult(req);

    if(!result.isEmpty()){
        return res.status(400).send({error: result.array()})
    }
    // console.log(result);   
    // console.log(req['express-validator#contexts']);
    const body = matchedData(req);
    const newUser = {id : users[users.length-1].id + 1, ...body};
    users.push(newUser);
    res.status(201).send(newUser);
});

route.put('/api/users/:id',getUserIndexbyId, (req,res) => {
        const {userIndex}= req;
        const {body} = req;
        users[userIndex] = { ...users[userIndex], ...body };
        res.status(200).send({msg: "Updated"})
})
route.patch('/api/users/:id',getUserIndexbyId, (req,res) => {
        const {userIndex} = req;
        const {body} = req;
        users[userIndex] = {...users[userIndex], ...body}
        res.sendStatus(200);
})

route.delete('/api/users/:id', getUserIndexbyId, (req, res) => {
        const {userIndex} = req;
        users.splice(userIndex,1);
        res.sendStatus(200);
})
export default route;