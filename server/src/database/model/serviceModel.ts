import { Table, Column, Model, DataType } from "sequelize-typescript";


@Table({ tableName: "services", modelName: "Service", timestamps: true })
class Service extends Model {

  @Column({ 
    primaryKey: true, 
    type: DataType.UUID, 
    defaultValue: DataType.UUIDV4  
  })
  declare id: string;

  @Column({ 
    type: DataType.UUID, 
    allowNull: false
  })
  declare portfolioId: string;

  // Lucide icon name, e.g. "Code2", "Server". Frontend maps it to the component.
  @Column({ 
    type: DataType.STRING, 
    allowNull: false 
  })
  declare icon: string;

  @Column({
    type: DataType.STRING(7),
    allowNull: false,
    validate: { is: /^#[0-9A-Fa-f]{6}$/ },
  })
  declare color: string;

  @Column({ 
    type: DataType.STRING, 
    allowNull: false 

  })
  declare title: string;

  @Column({ 
    type: DataType.STRING, 
    allowNull: false 
  
  })
  declare short: string;

  @Column({ 
    type: DataType.TEXT, 
    allowNull: false 

  })
  declare detail: string;

  @Column({ 
    type: DataType.ARRAY(DataType.STRING),
    allowNull: false, 
    defaultValue: [] 

  })
  declare tags: string[];

  @Column({ 
    type: DataType.INTEGER, 
    allowNull: false, 
    defaultValue: 0 

  })
  declare sortOrder: number;

  @Column({ 
    type: DataType.BOOLEAN,
     allowNull: false, 
    defaultValue: true 

  })
  declare isVisible: boolean;
}

export default Service;