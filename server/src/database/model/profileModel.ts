import { Table, Column, DataType, Model } from "sequelize-typescript";

@Table({
  tableName: "profiles",
  modelName: "Profile",
  timestamps: true,
})
class Profile extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare role: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare tagline: string;


  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare location: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;



  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare profileImage: string;


  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare resumeUrl: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare githubUrl: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare linkedinUrl: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare facebookUrl: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare instagramUrl: string;

}

export default Profile;