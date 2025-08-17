# Discord Economy Bot

## Overview

This is a Discord bot that provides a comprehensive economy system with gaming, inventory management, and activity-based earning mechanics. The bot allows users to earn virtual currency through various activities like fishing, hunting, and playing games, while maintaining persistent user data and inventory systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Bot Framework
- **Discord.js v14**: Main framework for Discord API interactions
- **Slash Commands**: Modern command system with built-in validation and autocomplete
- **Event-driven Architecture**: Modular event handling system for bot lifecycle management

### Database Layer
- **SQLite with better-sqlite3**: Local database for user data persistence
- **Schema Design**: Normalized tables for users, inventory, cooldowns, and game statistics
- **WAL Mode**: Write-Ahead Logging enabled for better performance and concurrency
- **Prepared Statements**: Pre-compiled SQL statements for security and performance

### Command Structure
Commands are organized into logical modules:
- **Economy Commands**: Balance management, daily rewards, banking operations
- **Activity Commands**: Fishing, hunting with cooldown systems and probability mechanics
- **Game Commands**: Coinflip, dice, trivia with betting systems
- **Inventory System**: Item collection, usage, and value tracking
- **Utility Commands**: Leaderboards, profiles, user statistics

### Core Systems

#### Economy System
- **Dual Currency Storage**: Separate wallet and bank balances
- **Experience Points**: Level progression system tied to activities
- **Risk/Reward Mechanics**: Robbery system with protection and cooldowns
- **Daily Rewards**: Time-gated income with level-based bonuses

#### Activity System
- **Probability-based Rewards**: Fishing and hunting with rarity tiers
- **Cooldown Management**: Database-backed cooldown system preventing spam
- **Item Collection**: Activity-specific items with varying values and rarity

#### Gaming System
- **Multiple Game Types**: Coinflip, dice rolling, trivia questions
- **Betting Mechanics**: Risk-based gameplay with wallet integration
- **Statistics Tracking**: Win/loss ratios and betting history
- **External API Integration**: Trivia questions from external services with fallback data

#### Inventory Management
- **Item Categorization**: Fish, hunt trophies, tools, collectibles
- **Quantity Tracking**: Stack-based item storage
- **Value System**: Item pricing and net worth calculations
- **Usage Mechanics**: Item consumption and selling systems

### Security and Performance
- **Input Validation**: Parameter validation for all user inputs
- **Rate Limiting**: Global and command-specific cooldown systems
- **Error Handling**: Comprehensive try-catch blocks with user feedback
- **SQL Injection Prevention**: Prepared statements for all database operations

### Bot Management
- **Command Registration**: Automatic slash command deployment and registration
- **Event Handling**: Modular event system for ready, interaction, and error events
- **Maintenance Tasks**: Periodic cleanup and optimization routines

## External Dependencies

### Core Dependencies
- **discord.js**: Discord API wrapper and bot framework
- **better-sqlite3**: High-performance SQLite database driver

### Optional Integrations
- **Axios**: HTTP client for external API calls (trivia questions, memes)
- **Canvas**: Image manipulation for profile pictures and effects
- **Reddit API**: Meme fetching from various subreddit sources

### Environment Configuration
- **DISCORD_TOKEN**: Bot authentication token
- **CLIENT_ID**: Discord application client ID
- **Database File**: Local SQLite file (economy.db) for data persistence

The architecture supports easy extension with additional commands, games, and external service integrations while maintaining data consistency and user experience quality.