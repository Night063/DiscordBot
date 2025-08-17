const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Get bot token from environment or placeholder
const token = process.env.DISCORD_TOKEN || 'YOUR_BOT_TOKEN_HERE';
const clientId = process.env.CLIENT_ID || 'YOUR_CLIENT_ID_HERE';

// Collect all commands
const commands = [];

function loadCommands(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            loadCommands(filePath);
        } else if (file.endsWith('.js')) {
            const command = require(filePath);
            if (command.data && command.execute) {
                commands.push(command.data.toJSON());
                console.log(`✅ Loaded command: ${command.data.name}`);
            } else {
                console.log(`⚠️  Skipped file: ${filePath} (missing data or execute)`);
            }
        }
    }
}

// Load all commands
loadCommands('./commands');

console.log(`📝 Found ${commands.length} commands to deploy`);

// Deploy commands
const rest = new REST({ version: '10' }).setToken(token);

(async () => {
    try {
        console.log('🚀 Started refreshing application (/) commands...');
        
        // Deploy commands globally
        const data = await rest.put(
            Routes.applicationCommands(clientId),
            { body: commands }
        );
        
        console.log(`✅ Successfully reloaded ${data.length} application (/) commands globally`);
        console.log('⏰ Global commands may take up to 1 hour to appear in Discord');
        
        // Optionally deploy to a specific guild for instant testing
        const guildId = process.env.GUILD_ID;
        if (guildId) {
            console.log(`🏰 Deploying commands to guild ${guildId} for instant testing...`);
            
            const guildData = await rest.put(
                Routes.applicationGuildCommands(clientId, guildId),
                { body: commands }
            );
            
            console.log(`✅ Successfully deployed ${guildData.length} commands to guild ${guildId}`);
            console.log('⚡ Guild commands are available immediately');
        }
        
        // Log all deployed commands
        console.log('\n📋 Deployed Commands:');
        commands.forEach((command, index) => {
            console.log(`${index + 1}. /${command.name} - ${command.description}`);
        });
        
        console.log('\n🎉 Command deployment completed successfully!');
        
    } catch (error) {
        console.error('❌ Error deploying commands:', error);
        
        if (error.code === 50001) {
            console.error('🔑 Invalid bot token. Please check your DISCORD_TOKEN environment variable.');
        } else if (error.code === 10002) {
            console.error('🤖 Invalid client ID. Please check your CLIENT_ID environment variable.');
        } else if (error.code === 50013) {
            console.error('🚫 Missing permissions. Make sure the bot has the required permissions.');
        } else if (error.rawError?.message?.includes('rate limited')) {
            console.error('⏱️  Rate limited. Please wait before deploying commands again.');
        }
        
        process.exit(1);
    }
})();

// Export for use in other files
module.exports = { commands };
