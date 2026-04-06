// inventarios.js
const { MongoClient } = require('mongodb');

// URL de conexión (se guarda como variable de entorno en Render)
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);
const dbName = 'discordBot';
const collectionName = 'inventarios';

async function getCollection() {
  if (!client.topology || !client.topology.isConnected()) {
    await client.connect();
  }
  return client.db(dbName).collection(collectionName);
}

// -------------------- Roles --------------------

async function addRol(userId, rol) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const existing = await col.findOne({ userId, rol });
  if (existing) return false;
  await col.insertOne({ userId, rol, items: {} });
  return true;
}

async function modifyRol(userId, oldRol, newRol) {
  const col = await getCollection();
  oldRol = oldRol.toUpperCase();
  newRol = newRol.toUpperCase();
  const result = await col.findOne({ userId, rol: oldRol });
  if (!result) return false;
  await col.updateOne({ userId, rol: oldRol }, { $set: { rol: newRol } });
  return true;
}

async function deleteRol(userId, rol) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const result = await col.deleteOne({ userId, rol });
  return result.deletedCount > 0;
}

// -------------------- Ítems --------------------

async function addItem(userId, rol, id, des, cantidad, tipo) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const doc = await col.findOne({ userId, rol });
  if (!doc) {
    await col.insertOne({ userId, rol, items: {} });
  }
  await col.updateOne(
    { userId, rol },
    { $set: { [`items.${id}`]: { des, cantidad: parseInt(cantidad), tipo } } },
    { upsert: true }
  );
  return true;
}

async function modifyItem(userId, rol, id, field, newValue) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const doc = await col.findOne({ userId, rol });
  if (!doc || !doc.items[id]) return null;

  if (field === 'name') {
    const item = doc.items[id];
    if (item.cantidad > 1) {
      item.cantidad -= 1;
      doc.items[newValue] = { ...item, cantidad: 1 };
    } else {
      doc.items[newValue] = item;
      delete doc.items[id];
    }
    await col.updateOne({ userId, rol }, { $set: { items: doc.items } });
  } else {
    await col.updateOne(
      { userId, rol },
      { $set: { [`items.${id}.${field}`]: newValue } }
    );
  }
  return true;
}

async function deleteItem(userId, rol, id, cantidad = 1) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const doc = await col.findOne({ userId, rol });
  if (!doc || !doc.items[id]) return false;

  const item = doc.items[id];
  item.cantidad -= cantidad;

  if (item.cantidad <= 0) {
    delete doc.items[id];
  } else {
    doc.items[id] = item;
  }

  await col.updateOne({ userId, rol }, { $set: { items: doc.items } });
  return true;
}

async function getInventario(userId, rol) {
  const col = await getCollection();
  rol = rol.toUpperCase();
  const doc = await col.findOne({ userId, rol });
  return doc ? doc.items : null;
}

module.exports = { addRol, modifyRol, deleteRol, addItem, modifyItem, deleteItem, getInventario };
