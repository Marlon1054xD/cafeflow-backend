const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Cerveza = require("../../src/models/cerveza.model");
const Pedido = require("../../src/models/pedido.model");
const Usuario = require("../../src/models/usuario.model");

async function connectToTestDatabase() {
  const { loadEnvironment, validateEnvironment } = require(
    "../../src/config/environment",
  );
  const { validateTestMongoUri } = require("../integration/uri-safety");

  process.env.NODE_ENV = "test";
  loadEnvironment();
  validateEnvironment();
  const databaseName = validateTestMongoUri(process.env.MONGODB_URI_TEST);
  if (databaseName !== "cafeflow_test") {
    throw new Error(
      "Las pruebas Selenium solo pueden usar la base aislada cafeflow_test.",
    );
  }
  await mongoose.connect(process.env.MONGODB_URI_TEST, {
    serverSelectionTimeoutMS: 5000,
  });
}

async function prepareFixtures() {
  await connectToTestDatabase();
  const runId = crypto.randomUUID();
  const email = `selenium-${runId}@example.test`;
  const password = crypto.randomBytes(24).toString("base64url");
  const adminEmail = `selenium-admin-${runId}@example.test`;
  const adminPassword = crypto.randomBytes(24).toString("base64url");
  const adminBeerName = `Cerveza Selenium Admin ${runId.slice(0, 8)}`;
  const beerName = `Lager Selenium ${runId.slice(0, 8)}`;
  let user;
  let admin;
  let beer;

  try {
    user = await Usuario.create({
      nombre: "Cliente Selenium",
      email,
      password: await bcrypt.hash(password, 12),
      rol: "cliente",
    });
    admin = await Usuario.create({
      nombre: "Administrador Selenium",
      email: adminEmail,
      password: await bcrypt.hash(adminPassword, 12),
      rol: "admin",
    });
    beer = await Cerveza.create({
      nombre: beerName,
      descripcion: "Lager disponible para la regresión Selenium.",
      precio: 8500,
      disponible: true,
    });

    return {
      beerId: beer._id.toString(),
      beerName,
      email,
      password,
      adminBeerName,
      adminEmail,
      adminPassword,
      adminUserId: admin._id.toString(),
      userId: user._id.toString(),
    };
  } catch (error) {
    try {
      if (beer) {
        await Cerveza.deleteOne({ _id: beer._id });
      }
      if (user) {
        await Usuario.deleteOne({ _id: user._id });
      }
      if (admin) {
        await Usuario.deleteOne({ _id: admin._id });
      }
    } finally {
      await mongoose.disconnect();
    }
    throw error;
  }
}

async function removeFixtures(fixture) {
  try {
    await Pedido.deleteMany({ usuario: fixture.userId });
    if (fixture.adminBeerName) {
      await Cerveza.deleteOne({ nombre: fixture.adminBeerName });
    }
    await Cerveza.deleteOne({ _id: fixture.beerId });
    await Usuario.deleteOne({ _id: fixture.userId });
    if (fixture.adminUserId) {
      await Usuario.deleteOne({ _id: fixture.adminUserId });
    }

    const remainingFixtures = await Promise.all([
      Usuario.exists({ _id: fixture.userId }),
      fixture.adminUserId
        ? Usuario.exists({ _id: fixture.adminUserId })
        : Promise.resolve(null),
      Cerveza.exists({ _id: fixture.beerId }),
      fixture.adminBeerName
        ? Cerveza.exists({ nombre: fixture.adminBeerName })
        : Promise.resolve(null),
      Pedido.exists({ usuario: fixture.userId }),
    ]);
    if (remainingFixtures.some(Boolean)) {
      throw new Error("No se pudieron eliminar todos los fixtures Selenium.");
    }
  } finally {
    await mongoose.disconnect();
  }
}

module.exports = { prepareFixtures, removeFixtures };
