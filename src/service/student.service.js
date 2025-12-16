import Students from "../model/student.model.js";

export const StudentService = {
  async getAll() {
    const students = await Students.findAll();
    return students;
  },
  async getById(id) {
    const student = await Students.findByPk(id);
    if (!student) return null;
    return student;
  },
  async create(data) {
    const student = await Students.create(data);
    return student;
  },
  async update(id, data) {
    const student = await Students.findByPk(id);
    if (!student) return null;
    const newStudent = await student.update(data);
    return newStudent;
  },
  async delete(id) {
    const student = await Students.findByPk(id);
    if (!student) return null;
    await student.destroy();
    return true;
  },
};
