import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Update User Data Transfer Object (DTO)
 * 
 * This class represents the data structure for updating a user.
 * It extends the CreateUserDto and adds Swagger decorators for better API documentation.
 */
export class UpdateUserDto extends PartialType(CreateUserDto) {
  /**
   * Email address of the user.
   * 
   * This field is optional and can be updated.
   */
  @ApiProperty({ required: false })
  email?: string;

  /**
   * Password of the user.
   * 
   * This field is optional and can be updated. It must be at least 6 characters long.
   */
  @ApiProperty({ required: false, minLength: 6 })
  password?: string;

  @ApiProperty({ required: false })
  name?: string;
}