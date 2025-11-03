import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";

export class Tag extends Model<InferAttributes<Tag>, InferCreationAttributes<Tag>> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare userId: string;
}
