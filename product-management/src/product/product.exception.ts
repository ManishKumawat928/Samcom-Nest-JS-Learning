import { HttpException ,HttpStatus} from "@nestjs/common";

export class ProductException extends HttpException {
  constructor() {
    super('This is custom error', HttpStatus.BAD_REQUEST);
  }
}
