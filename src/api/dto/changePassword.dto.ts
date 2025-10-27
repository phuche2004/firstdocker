export class ChangePasswordDTO {
    userId: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  
    constructor(data: {
      userId: string;
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    }) {
      this.userId = data.userId;
      this.currentPassword = data.currentPassword;
      this.newPassword = data.newPassword;
      this.confirmPassword = data.confirmPassword;
    }
  }