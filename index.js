// index.js
const { Client, GatewayIntentBits } = require('discord.js');
const { handleCommand } = require('./commands');

// Render usa variables de entorno seguras
const TOKEN = process.env.DISCORD_TOKEN;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bot Nano está corriendo!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor web escuchando en puerto ${PORT}`);
});

client.once('ready', () => {
  console.log(` Bot conectado como ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;
  try {
    await handleCommand(interaction);
  } catch (error) {
    console.error(' Error ejecutando comando:', error);
    if (!interaction.replied) {
      await interaction.reply('Hubo un error ejecutando el comando.');
    }
  }
});

client.login(TOKEN);
