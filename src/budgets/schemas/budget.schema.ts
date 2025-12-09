import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BudgetDocument = Budget & Document;

@Schema({ timestamps: true })
export class Budget {
  @Prop({ required: true, ref: 'User' })
  user: Types.ObjectId;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ default: 'monthly' })
  period: string; // e.g., 'monthly', 'weekly', 'yearly'

  @Prop({ default: 0 })
  spent: number;
}

export const BudgetSchema = SchemaFactory.createForClass(Budget);