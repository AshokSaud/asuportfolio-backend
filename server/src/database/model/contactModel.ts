import{Table,Column,DataType, Model} from "sequelize-typescript"

@Table({
    tableName: "contactMessages",
    modelName: "ContactMessage",
    timestamps: true
})

class ContactMessage extends Model{
    @Column({
        primaryKey : true,
        type : DataType.UUID,
        defaultValue :DataType.UUIDV4
    })
    declare id: string
    @Column({
        type:DataType.STRING,
        allowNull:false
    })
    declare myName: string

    @Column({
        type:DataType.STRING,
        allowNull: false
    })
    declare email: string

    @Column({
        type:DataType.TEXT,
        allowNull: false
    })
    declare subject: string

    @Column({
        type:DataType.TEXT
    })
    declare description: string

}
export default ContactMessage