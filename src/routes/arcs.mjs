import {arcs} from "../utils/constants.mjs";
import { Router } from "express";

const route = Router();

route.get('/api/arcs', (req,res) => {
    // res.status(200).send(arcs);

    const {filter, value} = req.query;
    console.log(filter, value);
    if(filter && value){
        return res.status(200).send(arcs.filter((arc) => arc[filter].toLowerCase().includes(value)));
    }
    res.send(arcs);
})
route.get('/api/arcs/:id', (req,res) =>{
    // console.log(req.params);
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg: "Bad request. Invalid Id"});
    }
    const arc = arcs.find((arcId) => arcId.id === id)
        if(arc){
            return res.status(200).send(arc);
        }
        else{
            return res.status(404).send({msg:"user Not Found."});
        }
})

export default route;