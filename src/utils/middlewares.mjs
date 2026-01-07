import {users} from "./constants.mjs";

const getUserIndexbyId = (req,res,next) => {
    const id = parseInt(req.params.id);
        if(isNaN(id)){
        res.status(400).send({msg: "Bad request. Invalid Id"});
    }
    const userIndex = users.findIndex((userId) => userId.id === id)
        if(userIndex === -1){
             return res.status(404).send({msg:"user Not Found."});
        }
        req.userIndex = userIndex;
        next();
}

export default getUserIndexbyId;