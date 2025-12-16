import db from "../config/database.config.js";
import { DataTypes } from "sequelize";

const Students = db.define(
  "students",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    s_class: { type: DataTypes.STRING, allowNull: false },
    nis: { type: DataTypes.INTEGER, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    fotoKey: { type: DataTypes.STRING, allowNull: false },
    fotoUrl: { type: DataTypes.STRING, allowNull: false },
  },
  {
    freezeTableName: true,
  }
);

export default Students;
