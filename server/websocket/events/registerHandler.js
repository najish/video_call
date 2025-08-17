module.exports = (ws, clients, data) => {
  clients.set(data.id, ws);
  console.log(`User registered: ${data.id}`);
};
