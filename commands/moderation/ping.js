const { SlashCommandBuilder } = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Botun aktif olup olmadığını gösterir.'),

    async execute(interaction) {

        await interaction.reply('Pong!');
    }
};