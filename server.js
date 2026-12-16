import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8"
  });

  res.end(
    JSON.stringify({
      status: "success",
      message: "Sistema de turnos y reservas activo"
    })
  );
});

server.listen(8080, () => {
  console.log("Servidor ejecutándose en el puerto 8080");
});
