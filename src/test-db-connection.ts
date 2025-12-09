import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { connect, connection } from 'mongoose';

async function testDatabaseConnection() {
  try {
    console.log('Testing database connection...');
    
    // Create a minimal app instance
    const app = await NestFactory.createApplicationContext(AppModule);
    const configService = app.get(ConfigService);
    
    // Get MongoDB URI from config
    const mongoUri = configService.get<string>('MONGODB_URI') || 'mongodb://localhost/expense-tracker';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    
    // Try to connect
    await connect(mongoUri, {
      serverSelectionTimeoutMS: 5000, // 5 seconds timeout
    });
    
    console.log('✅ Successfully connected to MongoDB!');
    console.log(`Database name: ${connection.name}`);
    
    // Close the connection
    await connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

testDatabaseConnection();
