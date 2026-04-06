// deploy-commands.js
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

// Render usa variables de entorno seguras
const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID; // pon tu Client ID en Render
const GUILD_ID = process.env.GUILD_ID;   // pon tu Guild ID en Render

const commands = [
  // Ping
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Responde con Pong!')
    .toJSON(),

  // Inventario
  new SlashCommandBuilder()
    .setName('inventario')
    .setDescription('Muestra el inventario de un rol')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol/personaje')
        .setRequired(true)
    )
    .toJSON(),

  // Roles
  new SlashCommandBuilder()
    .setName('roladd')
    .setDescription('Crea un nuevo rol vacío')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol a crear')
        .setRequired(true)
    )
    .toJSON(),

  new SlashCommandBuilder()
    .setName('rolmodify')
    .setDescription('Renombra un rol existente')
    .addStringOption(option =>
      option.setName('old')
        .setDescription('Nombre actual del rol')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('new')
        .setDescription('Nuevo nombre del rol')
        .setRequired(true)
    )
    .toJSON(),

  new SlashCommandBuilder()
    .setName('roldelete')
    .setDescription('Elimina un rol y sus inventarios')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol a eliminar')
        .setRequired(true)
    )
    .toJSON(),

  // Ítems
  new SlashCommandBuilder()
    .setName('itemadd')
    .setDescription('Añade un ítem a un inventario de rol')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol/personaje')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('id')
        .setDescription('Nombre del ítem')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('des')
        .setDescription('Descripción del ítem')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('cantidad')
        .setDescription('Cantidad del ítem')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('tipo')
        .setDescription('Tipo del ítem (Consumible, Objeto, Permanente)')
        .setRequired(true)
    )
    .toJSON(),

  new SlashCommandBuilder()
    .setName('itemmodify')
    .setDescription('Modifica un ítem existente en un inventario')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol/personaje')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('id')
        .setDescription('Nombre del ítem a modificar')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('field')
        .setDescription('Campo a modificar (name, des, tipo)')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('new')
        .setDescription('Nuevo valor')
        .setRequired(true)
    )
    .toJSON(),

  new SlashCommandBuilder()
    .setName('itemdelete')
    .setDescription('Elimina o reduce cantidad de un ítem')
    .addStringOption(option =>
      option.setName('rol')
        .setDescription('Nombre del rol/personaje')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('id')
        .setDescription('Nombre del ítem a eliminar')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('cantidad')
        .setDescription('Cantidad a eliminar (por defecto 1)')
        .setRequired(false)
    )
    .toJSON(),

  // Evolución de habilidades
  new SlashCommandBuilder()
    .setName('mevolution')
    .setDescription('Muestra un mensaje de evolución de habilidad')
    .addStringOption(option =>
      option.setName('evo')
        .setDescription('Nombre original de la habilidad')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('nuevo')
        .setDescription('Nuevo nombre de la habilidad')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('tipo')
        .setDescription('Tipo de la habilidad (Pasiva, Activa, etc.)')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('des')
        .setDescription('Descripción de la habilidad')
        .setRequired(true)
    )
    .toJSON(),

  // Combinación de habilidades
  new SlashCommandBuilder()
    .setName('mcombine')
    .setDescription('Muestra un mensaje de combinación de habilidades')
    .addStringOption(option =>
      option.setName('habilidad1')
        .setDescription('Nombre de la primera habilidad')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('habilidad2')
        .setDescription('Nombre de la segunda habilidad')
        .setRequired(true)
    )
    .toJSON()
];

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    console.log('Registrando comandos slash...');
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );
    console.log('Comandos registrados correctamente.');
  } catch (error) {
    console.error(error);
  }
})();
