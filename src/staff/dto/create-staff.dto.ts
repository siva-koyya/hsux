export class CreateStaffDto {
  fullName!: string;       // Required
  email!: string;          // Required
  phone?: string;          // Optional
  password?: string;       // Optional: can provide a default in service if not passed
}

export class LoginDto {
  email!: string;          // Required
  password!: string;       // Required
}
