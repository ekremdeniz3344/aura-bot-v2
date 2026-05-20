const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Bir üyeyi banlar.')
        
        .addUserOption(option =>
            option
                .setName('uye')
                .setDescription('Banlanacak üye')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('sebep')
                .setDescription('Ban sebebi')
        )

        .setDefaultMemberPermissions(
            PermissionFlagsBits.BanMembers
        ),

    async execute(interaction) {

        const user =
            interaction.options.getUser('uye');

        const sebep =
            interaction.options.getString('sebep')
            || 'Sebep belirtilmedi';

        const member =
            await interaction.guild.members.fetch(user.id);

        await member.ban({ sebep });

        await interaction.reply(
            `${user.tag} banlandı.\nSebep: ${sebep}`
        );
    }
};