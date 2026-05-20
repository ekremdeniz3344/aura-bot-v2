require('dotenv').config();

const fs = require('fs');

const {
    REST,
    Routes
} = require('discord.js');

const commands = [];

const commandFolders = fs.readdirSync('./commands');

for (const folder of commandFolders) {

    const commandFiles = fs
        .readdirSync(`./commands/${folder}`)
        .filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {

        const command = require(`./commands/${folder}/${file}`);

        commands.push(command.data.toJSON());
    }
}

const rest = new REST({ version: '10' })
    .setToken(process.env.TOKEN);

(async () => {

    try {

        console.log('Slash komutları yükleniyor...');

        await rest.put(
            Routes.applicationCommands('1506651741704294561'),
            { body: commands }
        );

        console.log('Komutlar yüklendi.');

    } catch (error) {
        console.log(error);
    }
})();