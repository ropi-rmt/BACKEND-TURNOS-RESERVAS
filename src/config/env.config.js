import dotenv from "dotenv";

dotenv.config();

const rawPort = process.env.PORT;
const nodeEnv = process.env.NODE_ENV;

if (!rawPort || rawPort.trim() === "") {
  throw new Error("La variable PORT es obligatoria");
}

if (!nodeEnv || nodeEnv.trim() === "") {
  throw new Error("La variable NODE_ENV es obligatoria");
}

const port = Number(rawPort);

if (
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535
) {
  throw new Error(
    "PORT debe ser un número entero entre 1 y 65535"
  );
}

const allowedEnvironments = [
  "development",
  "production",
  "test"
];

if (!allowedEnvironments.includes(nodeEnv)) {
  throw new Error(
    "NODE_ENV debe ser development, production o test"
  );
}

const config = {
  port: port,
  nodeEnv: nodeEnv
};

export default config;