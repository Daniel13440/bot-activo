const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const multas = require('./multas.json');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'apertura') {
    const userId = interaction.user.id;
    const multasUsuario = multas[userId] || [];
    const activas = multasUsuario.filter(m => m.activa);

    if (activas.length > 0) {
      await interaction.reply(`🚨 Tienes **${activas.length} multa(s)** activa(s). Debes pagarlas antes de acceder.`);
    } else {
      await interaction.reply('✅ No tienes multas activas. Bienvenido al servidor RP.');
    }
  }
});

client.login(TOKEN);