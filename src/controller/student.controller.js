import { StudentService } from "../service/student.service.js";
import { uploadToS3, deleteFromS3 } from "../helper/upload.helper.js";
import dotenv from "dotenv";
dotenv.config();

export const StudentController = {
  async getAll(req, res) {
    try {
      const students = await StudentService.getAll();
      if (students.length === 0)
        return res.success("students data is empty", 200);
      res.success("success to get students data", students);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async getById(req, res) {
    try {
      const student = await StudentService.getById(req.params.id);
      if (!student) return res.error("student data not available", 404);
      res.success("success to get student data", student);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async create(req, res) {
    const { name, s_class, nis, email } = req.body;
    const requiredField = { name, s_class, nis, email };
    const errors = {};
    for (const [key, value] of Object.entries(requiredField)) {
      if (
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "")
      ) {
        errors[key] = `${key} required`;
      }
    }
    if (Object.keys(errors).length > 0) {
      return res.error(errors, 400);
    }
    try {
      let fotoKey = null;
      let fotoUrl = null;
      if (!req.file) return res.error("foto required", 400);
      fotoKey = `images/${Date.now()}-${req.file.originalname}`;
      await uploadToS3(req.file.buffer, req.file.mimetype, fotoKey);
      fotoUrl = `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fotoKey}`;
      const student = await StudentService.create({
        name,
        s_class,
        nis,
        email,
        fotoKey,
        fotoUrl,
      });
      res.success("student data created", student, 201);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async update(req, res) {
    try {
      const { name, s_class, nis, email } = req.body;

      const student = await StudentService.getById(req.params.id);
      if (!student) return res.error("student data not available", 404);

      let fotoKey = student.fotoKey;
      let fotoUrl = student.fotoUrl;

      if (req.file) {
        if (student.fotoKey) {
          await deleteFromS3(student.fotoKey);
        }

        fotoKey = `images/${Date.now()}-${req.file.originalname}`;
        await uploadToS3(req.file.buffer, req.file.mimetype, fotoKey);
        fotoUrl = `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fotoKey}`;
      }

      const newStudent = await StudentService.update(req.params.id, {
        name,
        s_class,
        nis,
        email,
        fotoKey,
        fotoUrl,
      });

      res.success("student data updated", newStudent);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async delete(req, res) {
    try {
      const student = await StudentService.getById(req.params.id);
      if (!student) return res.error("student data not available", 404);
      await deleteFromS3(student.fotoKey);
      await StudentService.delete(req.params.id);
      return res.success("student data deleted");
    } catch (error) {
      res.error(error.message, 500);
    }
  },
};
