// commands.js
const { EmbedBuilder } = require('discord.js');
const {
  addRol,
  modifyRol,
  deleteRol,
  addItem,
  modifyItem,
  deleteItem,
  getInventario
} = require('./inventarios');

async function handleCommand(interaction) {
  const userId = interaction.user.id;

  // -------------------- Ping --------------------
  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong!');
  }

  // -------------------- Roles --------------------
  if (interaction.commandName === 'roladd') {
    const rol = interaction.options.getString('rol');
    const result = addRol(userId, rol);
    if (!result) {
      await interaction.reply(`El rol **${rol}** ya existe en tus inventarios.`);
      return;
    }
    await interaction.reply(`Rol **${rol}** creado correctamente.`);
  }

  if (interaction.commandName === 'rolmodify') {
    const oldRol = interaction.options.getString('old');
    const newRol = interaction.options.getString('new');
    const result = modifyRol(userId, oldRol, newRol);
    if (!result) {
      await interaction.reply(`El rol **${oldRol}** no existe en tus inventarios.`);
      return;
    }
    await interaction.reply(`Rol **${oldRol}** renombrado a **${newRol}**.`);
  }

  if (interaction.commandName === 'roldelete') {
    const rol = interaction.options.getString('rol');
    const result = deleteRol(userId, rol);
    if (!result) {
      await interaction.reply(`El rol **${rol}** no existe en tus inventarios.`);
      return;
    }
    await interaction.reply(`Rol **${rol}** y sus inventarios fueron eliminados.`);
  }

  // -------------------- Ítems --------------------
  if (interaction.commandName === 'itemadd') {
    const rol = interaction.options.getString('rol');
    const id = interaction.options.getString('id');
    const des = interaction.options.getString('des');
    const cantidad = interaction.options.getString('cantidad');
    const tipo = interaction.options.getString('tipo');

    addItem(userId, rol, id, des, cantidad, tipo);
    await interaction.reply(`Ítem **${id}** añadido al inventario de **${rol}** (x${cantidad}) - ${tipo}.`);
  }

  if (interaction.commandName === 'itemmodify') {
    const rol = interaction.options.getString('rol');
    const id = interaction.options.getString('id');
    const field = interaction.options.getString('field'); // name, des, tipo
    const newValue = interaction.options.getString('new');

    const result = modifyItem(userId, rol, id, field, newValue);
    if (!result) {
      await interaction.reply(`El ítem **${id}** no existe en el inventario de **${rol}**.`);
      return;
    }
    await interaction.reply(`Ítem **${id}** modificado en el inventario de **${rol}**.`);
  }

  if (interaction.commandName === 'itemdelete') {
    const rol = interaction.options.getString('rol');
    const id = interaction.options.getString('id');
    const cantidad = interaction.options.getString('cantidad') || "1";

    const result = deleteItem(userId, rol, id, parseInt(cantidad));
    if (!result) {
      await interaction.reply(`El ítem **${id}** no existe en el inventario de **${rol}**.`);
      return;
    }
    await interaction.reply(`Ítem **${id}** actualizado/eliminado en el inventario de **${rol}**.`);
  }

  // -------------------- Inventario --------------------
  if (interaction.commandName === 'inventario') {
    const rol = interaction.options.getString('rol');
    const inv = getInventario(userId, rol);
    if (!inv) {
      await interaction.reply(`No existe inventario para el rol **${rol}**`);
      return;
    }

    const descripcionBonita = Object.entries(inv)
      .map(([id, item]) => ` ⚚ ${id} ⚚ (x${item.cantidad}) - ${item.tipo}\n<${item.des}>\n`)
      .join('\n');

    const embed = new EmbedBuilder()
      .setTitle(`Inventario de ${rol}`)
      .setColor(0xFFD700)
      .setDescription(descripcionBonita);

    await interaction.reply({ embeds: [embed] });
  }

  // -------------------- Evolución de habilidades --------------------
  if (interaction.commandName === 'mevolution') {
    const evo = interaction.options.getString('evo');
    const nuevo = interaction.options.getString('nuevo');
    const tipo = interaction.options.getString('tipo');
    const des = interaction.options.getString('des');

    const embed = new EmbedBuilder()
      .setColor(0x8A2BE2)
      .setTitle('⸸ **Una habilidad Evolucionó** ⸸')
      .setDescription(
        `"${evo}" se convirtió en...\n\n` +
        `𖣂  ${nuevo} 𖣂 (${tipo})\n<${des}>`
      );

    await interaction.reply({ embeds: [embed] });
  }

  // -------------------- Combinación de habilidades --------------------
  if (interaction.commandName === 'mcombine') {
    const habilidad1 = interaction.options.getString('habilidad1');
    const habilidad2 = interaction.options.getString('habilidad2');

    const embed = new EmbedBuilder()
      .setColor(0x00BFFF)
      .setTitle('⸸ **Combinación de habilidades posible** ⸸')
      .setDescription(
        `**${habilidad1} x ── ⋆⋅☆⋅⋆ ── ${habilidad2}**\n\n` +
        `¿Permites la combinación?\n` +
        `> **Si ꨄ︎**\n` +
        `> **No ☪︎**`
      );

    await interaction.reply({ embeds: [embed] });
  }
}

module.exports = { handleCommand };
