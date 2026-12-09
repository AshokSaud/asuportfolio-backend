import { Table, Column, DataType, Model } from "sequelize-typescript";

@Table({
  tableName: "projects",
  modelName: "Project",
  timestamps: true,
})
class Project extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare portfolioId: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare description: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare imageUrl: string;

  @Column({
    type: DataType.ARRAY(DataType.STRING),
    allowNull: false,
    defaultValue: [],
  })
  declare tags: string[];

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare liveUrl: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare githubUrl: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  declare featured: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare orderIndex: number;
}

export default Project;