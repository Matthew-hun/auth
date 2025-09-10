import { prisma } from "@/prisma/prisma";

class FriendCodeGenerator {
  code: string;
  codeLength: number;
  characters: string;

  constructor(codeLength: number = 8) {
    this.codeLength = codeLength;
    this.characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    this.code = this.generateCode();
  }

  private generateCode(): string {
    let result = "";
    const charactersLength = this.characters.length;
    for (let i = 0; i < this.codeLength; i++) {
      result += this.characters.charAt(
        Math.floor(Math.random() * charactersLength)
      );
    }
    return result;
  }
}

export async function generateUniqueFriendCode(length = 8): Promise<string> {
  let code: string;
  let exists = true;

  while (exists) {
    code = new FriendCodeGenerator(length).code;
    exists = !!(await prisma.user.findFirst({ where: { friendCode: code } }));
  }

  return code!;
}
