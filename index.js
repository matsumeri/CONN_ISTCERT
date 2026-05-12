require("dotenv").config();

const oracledb = require("oracledb");

const requiredEnv = ["DB_USER", "DB_PASSWORD", "DB_HOST", "DB_PORT", "DB_SERVICE"];

function initOracleClient() {
  if (!process.env.ORACLE_CLIENT_LIB_DIR) {
    return;
  }

  oracledb.initOracleClient({ libDir: process.env.ORACLE_CLIENT_LIB_DIR });
}

function getConfig() {
  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Faltan variables de entorno: ${missing.join(", ")}`);
  }

  return {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: `${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_SERVICE}`,
  };
}

async function main() {
  let connection;

  try {
    initOracleClient();
    connection = await oracledb.getConnection(getConfig());
    const result = await connection.execute("SELECT 1 AS STATUS FROM DUAL");

    console.log("Conexion Oracle OK");
    console.log(result.rows);
  } catch (error) {
    console.error("No se pudo conectar a Oracle.");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

main();
