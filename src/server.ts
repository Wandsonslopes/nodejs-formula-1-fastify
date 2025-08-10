import fastify from "fastify";
import cors from "@fastify/cors"

const server = fastify({ logger: true });

server.register(cors, {
    //origin: ["teste.com", "teste2.com"]
    origin: "*",
});

const teams = [
    { id: 1, name: "McLaren", base: "Reino Unido" },
    { id: 2, name: "Mercedes", base: "Reino Unido" }
];

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Lewis Hamilton", team: "Mercedes" }
];

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);
    return teams;
});

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);
    return drivers;
});

interface DriverParams{
    id: string
}

server.get<{Params:DriverParams}>("/drivers/:id", async (request, response)=>{
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if(!driver){
        response.type("application/json").code(404);
        return {message: "Motorista não encontrado!"}
    }else{
        response.type("application/json").code(200);
        return {driver};
    }
})

server.listen({ port: 3333 }, () => {
    console.log("Server init");
});
