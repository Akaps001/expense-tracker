import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TransactionDocument = Transaction & Document;

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

@Schema({ timestamps: true })
export class Transaction {
  @Prop({ required: true, ref: 'User' })
  user: Types.ObjectId;

  @Prop({ required: true, enum: TransactionType })
  type: TransactionType;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  category: string;

  @Prop()
  description: string;

  @Prop({ default: Date.now })
  date: Date;

  @Prop({ default: false })
  isRecurring: boolean;

  @Prop()
  recurringFrequency: string; // e.g., 'monthly', 'weekly'
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);