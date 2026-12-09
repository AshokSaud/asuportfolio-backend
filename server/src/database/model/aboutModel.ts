import { Table, Column, Model, DataType } from "sequelize-typescript";

// One row only. Holds the main intro card and the local time card.
@Table({ 
    tableName: "about", 
    modelName: "About", 
    timestamps: true 
})

class About extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID, 
    defaultValue: DataType.UUIDV4
 })
  declare id: string;
  @Column({ 
    type: DataType.UUID, 
    allowNull: false, 
    unique: true 
  })
  declare portfolioId: string;

  @Column({ 
    type: DataType.STRING, 
    allowNull: false 

  })
  declare name: string;

  @Column({ 
    type: DataType.STRING,
    allowNull: false 

  })
  declare role: string;

  @Column({ 
    type: DataType.STRING, 
    allowNull: true 

  })
  declare photoUrl: string | null;

  // Each item is one paragraph of the intro text
  @Column({
     type: DataType.ARRAY(DataType.TEXT), 
     allowNull: false, 
     defaultValue: []
    })
  declare intro: string[];

  @Column({ 
    
    type: DataType.STRING, 
    allowNull: false, 
    defaultValue: "Kathmandu, Nepal" 
})
  declare location: string;

  @Column({ 
    type: DataType.STRING, 
    allowNull: false, 
    defaultValue: "Asia/Kathmandu" 

  })
  declare timeZone: string;

  @Column({ 
    type: DataType.BOOLEAN, 
    allowNull: false, 
    defaultValue: true 
})
  declare openToWork: boolean;

  @Column({ 
    type: DataType.STRING, 
    allowNull: true 
})
  declare replyNote: string | null;
}

export default About;