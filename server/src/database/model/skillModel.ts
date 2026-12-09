import {
  Table,
  Column,
  DataType,
  Model,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import Profile from "./profileModel";

export const CATEGORIES = ["frontend", "backend", "tools"] as const;
export type Category = (typeof CATEGORIES)[number];

@Table({
  tableName: "skills",
  modelName: "Skill",
  timestamps: true,
  indexes: [
    { fields: ["portfolioId", "category", "orderIndex"] },
    { unique: true, fields: ["portfolioId", "category", "name"] },
  ],
})
class Skill extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  // same link Project uses, the id comes from .env
  @ForeignKey(() => Profile)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare portfolioId: string;

  @BelongsTo(() => Profile)
  declare profile: Profile;

  // "React.js"
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  // which panel it sits in
  @Column({
    type: DataType.ENUM(...CATEGORIES),
    allowNull: false,
  })
  declare category: Category;

  // react-icons export name, e.g. "SiReact".
  // Stored as text, turned back into a component by the icon map on the client.
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare iconKey: string;

  // 6 digit hex with #, no alpha.
  // The chips append 66 and 14, so 3 digit and 8 digit values are blocked.
  @Column({
    type: DataType.CHAR(7),
    allowNull: false,
    validate: { is: /^#[0-9A-Fa-f]{6}$/ },
    set(value: string) {
      this.setDataValue("color", value.toUpperCase());
    },
  })
  declare color: string;

  // short line under the active skill name
  @Column({
    type: DataType.STRING(120),
    allowNull: false,
  })
  declare note: string;

  // chip order inside the panel
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare orderIndex: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  declare published: boolean;
}

export default Skill;