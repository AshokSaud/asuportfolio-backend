import { Table, Column, Model, DataType } from "sequelize-typescript";

// Quick facts card, e.g. "Based in" / "Kathmandu, Nepal"
@Table({ tableName: "facts", modelName: "Fact", timestamps: true })
class Fact extends Model {
  @Column({ primaryKey: true, type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  declare id: string;

  @Column({ type: DataType.UUID, allowNull: false })
  declare portfolioId: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare label: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare value: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  declare sortOrder: number;
}

export default Fact;