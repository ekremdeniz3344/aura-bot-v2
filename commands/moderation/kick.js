const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Bir üyeyi sunucudan atar.')

        .addUserOption(option =>
            option
                .setName('uye')
                .setDescription('Atılacak üye')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('sebep')
                .setDescription('Atılma sebebi')
        )

        .setDefaultMemberPermissions(
            PermissionFlagsBits.KickMembers
        ),

    async execute(interaction) {

        const user =
            interaction.options.getUser('uye');

        const sebep =
            interaction.options.getString('sebep')
            || 'Sebep belirtilmedi';

        const member =
            await interaction.guild.members.fetch(user.id);

        await member.kick(sebep);

        await interaction.reply(
            `${user.tag} sunucudan atıldı.\nSebep: ${sebep}`
        );
    }
};