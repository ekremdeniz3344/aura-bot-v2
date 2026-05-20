const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('sil')
        .setDescription('Mesaj siler.')

        .addIntegerOption(option =>
            option
                .setName('adet')
                .setDescription('Silinecek mesaj sayısı')
                .setRequired(true)
        )

        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageMessages
        ),

    async execute(interaction) {

        const amount =
            interaction.options.getInteger('adet');

        await interaction.channel.bulkDelete(
            amount,
            true
        );

        await interaction.reply({
            content: `${amount} mesaj silindi.`,
            ephemeral: true
        });
    }
};