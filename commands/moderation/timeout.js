const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('mute')
        .setDescription('Bir üyeye susturma uygular.')

        .addUserOption(option =>
            option
                .setName('uye')
                .setDescription('Susturulacak üye')
                .setRequired(true)
        )

        .addIntegerOption(option =>
            option
                .setName('dakika')
                .setDescription('Kaç dakika susturulsun')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('sebep')
                .setDescription('Sebep')
        )

        .setDefaultMemberPermissions(
            PermissionFlagsBits.ModerateMembers
        ),

    async execute(interaction) {

        const user =
            interaction.options.getUser('uye');

        const dakika =
            interaction.options.getInteger('dakika');

        const sebep =
            interaction.options.getString('sebep')
            || 'Sebep belirtilmedi';

        const member =
            await interaction.guild.members.fetch(user.id);

        await member.timeout(
            dakika * 60 * 1000,
            sebep
        );

        await interaction.reply(
            `${user.tag} ${dakika} dakika timeout yedi.\nSebep: ${sebep}`
        );
    }
};