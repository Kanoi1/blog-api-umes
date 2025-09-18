const {Router,request,response} = require('express');
const router =Router();


var users = [
    {id:1, name:"PADREDOMINGO",role:"student"},
    {id:2, name:"Bob", role:"student"},
    {id:3, name:"Charlie", role:"student"}
];

router.get('/', (request, response) => {
    response.status(200).json(users);
});

router.get('/:id', (request, response) => {
    const id = request.params.id;
    const user=users.filter(user=>user.id==id);
    if(user.length>0){
        response.status(200).json(user);
    }else{
        response.status(404).json({message:"User not found por peruano"});
    }
});

router.post('/create', (request, response) => {
   const body = request.body;
   users.push(body);
   response.status(200).json({message:"User created successfully y NO es peruano",users});

});

router.delete('/:id', (request, response) => {
    const id = parseInt(request.params.id);
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
        users.splice(index, 1);
        response.status(200).json({ message: "User deleted successfully por ser muy peruano", users });
    } else {
        response.status(404).json({ message: "User not found por Peruano" });
    }
});


module.exports = router;
